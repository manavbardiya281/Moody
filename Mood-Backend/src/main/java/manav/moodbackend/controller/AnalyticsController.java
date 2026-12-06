package manav.moodbackend.controller;

import manav.moodbackend.dto.AnalyticsDashboardDTO;
import manav.moodbackend.dto.ReportResponseDTO;
import manav.moodbackend.entity.User;
import manav.moodbackend.service.AnalyticsService;
import manav.moodbackend.service.ReportService;
import manav.moodbackend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class AnalyticsController {

    private final AnalyticsService analyticsService;
    private final ReportService reportService;
    private final UserService userService;

    public AnalyticsController(AnalyticsService analyticsService, ReportService reportService, UserService userService) {
        this.analyticsService = analyticsService;
        this.reportService = reportService;
        this.userService = userService;
    }

    private Long currentUserId() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User u = userService.findByEmail(username);
        return u != null ? u.getId() : null;
    }

    @GetMapping("/analytics/dashboard")
    public ResponseEntity<AnalyticsDashboardDTO> getDashboard() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        AnalyticsDashboardDTO dto = analyticsService.getDashboard(userId);
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/reports/weekly")
    public ResponseEntity<ReportResponseDTO> getWeeklyReport() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        ReportResponseDTO dto = reportService.generateWeeklyReport(userId);
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/reports/monthly")
    public ResponseEntity<ReportResponseDTO> getMonthlyReport() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        ReportResponseDTO dto = reportService.generateMonthlyReport(userId);
        return ResponseEntity.ok(dto);
    }
}

