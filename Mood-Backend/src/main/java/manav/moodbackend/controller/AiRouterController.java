package manav.moodbackend.controller;

import manav.moodbackend.service.AiOrchestrator;
import manav.moodbackend.service.AiRouterService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiRouterController {
    private final AiRouterService routerService;
    private final AiOrchestrator orchestrator;

    public AiRouterController(AiRouterService routerService, AiOrchestrator orchestrator) {
        this.routerService = routerService;
        this.orchestrator = orchestrator;
    }

    // Generic router endpoint: {"type":"summary","payload":"..."}
    @PostMapping("/router")
    public ResponseEntity<?> route(@RequestBody Map<String, Object> body) {
        String payload = (String) body.getOrDefault("payload", "");
        Long userId = body.containsKey("userId") ? ((Number) body.get("userId")).longValue() : null;
        String mode = (String) body.getOrDefault("mode", "ai");

        if ("agent".equalsIgnoreCase(mode)) {
            String agent = (String) body.getOrDefault("agent", "journal");
            return ResponseEntity.ok(Map.of("result", orchestrator.orchestrate(agent, payload, userId)));
        }

        String result = routerService.route(payload, userId);
        return ResponseEntity.ok(Map.of("result", result));
    }
}

