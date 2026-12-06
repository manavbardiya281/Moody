package manav.moodbackend.controller;

import manav.moodbackend.dto.PredictionResponseDTO;
import manav.moodbackend.entity.BehaviourAnalysis;
import manav.moodbackend.service.BehaviourService;
import manav.moodbackend.service.ExplainabilityService;
import manav.moodbackend.service.PredictionService;
import manav.moodbackend.service.UserService;
import manav.moodbackend.service.RagService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final PredictionService predictionService;
    private final BehaviourService behaviourService;
    private final ExplainabilityService explainabilityService;
    private final UserService userService;
    private final RagService ragService;

    public AiController(PredictionService predictionService, BehaviourService behaviourService, ExplainabilityService explainabilityService, UserService userService, RagService ragService) {
        this.predictionService = predictionService;
        this.behaviourService = behaviourService;
        this.explainabilityService = explainabilityService;
        this.userService = userService;
        this.ragService = ragService;
    }

    private Long currentUserId() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        var u = userService.findByEmail(username);
        return u != null ? u.getId() : null;
    }

    @GetMapping("/predict")
    public ResponseEntity<PredictionResponseDTO> predict() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        PredictionResponseDTO dto = predictionService.predictTomorrowMood(userId);
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/behaviour")
    public ResponseEntity<BehaviourAnalysis> behaviour() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        BehaviourAnalysis ba = behaviourService.analyze(userId);
        return ResponseEntity.ok(ba);
    }

    @GetMapping("/rag-summary")
    public ResponseEntity<?> ragSummary() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        String summary = ragService.generateSummaryForUser(userId);
        return ResponseEntity.ok(java.util.Map.of("summary", summary));
    }
}



