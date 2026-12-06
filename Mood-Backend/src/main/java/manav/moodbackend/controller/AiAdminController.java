package manav.moodbackend.controller;

import manav.moodbackend.repository.AiMetricRepository;
import manav.moodbackend.entity.AiMetric;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/ai")
public class AiAdminController {

    private final AiMetricRepository aiMetricRepository;

    public AiAdminController(AiMetricRepository aiMetricRepository) {
        this.aiMetricRepository = aiMetricRepository;
    }

    @GetMapping("/metrics")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN','ROLE_SUPER_ADMIN')")
    public ResponseEntity<List<AiMetric>> metrics() {
        List<AiMetric> list = aiMetricRepository.findTop100ByOrderByCreatedAtDesc();
        return ResponseEntity.ok(list);
    }
}

