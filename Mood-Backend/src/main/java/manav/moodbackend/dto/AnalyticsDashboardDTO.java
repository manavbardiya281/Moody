package manav.moodbackend.dto;

import lombok.*;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnalyticsDashboardDTO {
    private Double averageMoodScore;
    private Double averageStressLevel;
    private Double averageEnergyLevel;
    private List<MoodTrendPoint> moodTrend;
    private Integer journalConsistencyPercent;
}

