package manav.moodbackend.controller;

import manav.moodbackend.dto.SosTriggerRequest;
import manav.moodbackend.entity.SosHistory;
import manav.moodbackend.service.SosService;
import manav.moodbackend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sos")
public class SosController {

    private final SosService sosService;
    private final UserService userService;

    public SosController(SosService sosService, UserService userService) {
        this.sosService = sosService;
        this.userService = userService;
    }

    private Long currentUserId() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        var u = userService.findByEmail(username);
        return u != null ? u.getId() : null;
    }

    @PostMapping("/trigger")
    public ResponseEntity<SosHistory> trigger(@RequestBody SosTriggerRequest req) {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        SosHistory saved = sosService.triggerSos(userId, req.getLatitude(), req.getLongitude());
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/history")
    public ResponseEntity<List<SosHistory>> history() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        return ResponseEntity.ok(sosService.getHistory(userId));
    }
}

