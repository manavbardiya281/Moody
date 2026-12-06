package manav.moodbackend.service;

import manav.moodbackend.dto.ReportResponseDTO;
import manav.moodbackend.entity.WellnessReport;
import manav.moodbackend.repository.WellnessReportRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReportService {

    private final AnalyticsService analyticsService;
    private final WellnessReportRepository reportRepository;

    public ReportService(AnalyticsService analyticsService, WellnessReportRepository reportRepository) {
        this.analyticsService = analyticsService;
        this.reportRepository = reportRepository;
    }

    public ReportResponseDTO generateWeeklyReport(Long userId) {
        var dashboard = analyticsService.getDashboard(userId);

        String summary = buildSummary(dashboard, "WEEKLY");
        Double score = computeWellnessScore(dashboard);

        WellnessReport report = WellnessReport.builder()
                .userId(userId)
                .reportType("WEEKLY")
                .summary(summary)
                .wellnessScore(score)
                .build();

        WellnessReport saved = reportRepository.save(report);

        return ReportResponseDTO.builder()
                .id(saved.getId())
                .reportType(saved.getReportType())
                .summary(saved.getSummary())
                .wellnessScore(saved.getWellnessScore())
                .generatedAt(saved.getGeneratedAt())
                .build();
    }

    public ReportResponseDTO generateMonthlyReport(Long userId) {
        var dashboard = analyticsService.getDashboard(userId);

        String summary = buildSummary(dashboard, "MONTHLY");
        Double score = computeWellnessScore(dashboard);

        WellnessReport report = WellnessReport.builder()
                .userId(userId)
                .reportType("MONTHLY")
                .summary(summary)
                .wellnessScore(score)
                .build();

        WellnessReport saved = reportRepository.save(report);

        return ReportResponseDTO.builder()
                .id(saved.getId())
                .reportType(saved.getReportType())
                .summary(saved.getSummary())
                .wellnessScore(saved.getWellnessScore())
                .generatedAt(saved.getGeneratedAt())
                .build();
    }

    private String buildSummary(Object dashboard, String period) {
        // For now produce a lightweight textual summary. Can be replaced with AI summarization later.
        return String.format("%s Wellness summary generated. See metrics for details.", period);
    }

    private Double computeWellnessScore(Object dashboard) {
        // Simple placeholder: return a normalized score between 0-100 based on averageMoodScore
        try {
            var d = (manav.moodbackend.dto.AnalyticsDashboardDTO) dashboard;
            double m = d.getAverageMoodScore() == null ? 0.0 : d.getAverageMoodScore();
            // assume mood score is on scale 0-10; normalize to 0-100
            return Math.min(100.0, Math.max(0.0, m * 10.0));
        } catch (Exception ex) {
            return 0.0;
        }
    }
}

