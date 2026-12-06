package manav.moodbackend.controller;

import manav.moodbackend.dto.AnalyticsDashboardDTO;
import manav.moodbackend.dto.HealthSyncRequest;
import manav.moodbackend.entity.WearableData;
import manav.moodbackend.service.HealthService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    private final HealthService healthService;

    public HealthController(HealthService healthService) {
        this.healthService = healthService;
    }

    @PostMapping("/sync")
    public ResponseEntity<?> syncHealth(@RequestBody HealthSyncRequest req) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        WearableData saved = healthService.syncHealthData(username, req);
        if (saved == null) return ResponseEntity.status(401).build();
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/dashboard")
    public ResponseEntity<AnalyticsDashboardDTO> getDashboard() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        AnalyticsDashboardDTO dto = healthService.getDashboardForUser(username);
        if (dto == null) return ResponseEntity.status(401).build();
        return ResponseEntity.ok(dto);
    }
}

