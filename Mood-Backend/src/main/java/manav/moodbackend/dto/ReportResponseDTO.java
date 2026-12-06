package manav.moodbackend.dto;

import lombok.*;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReportResponseDTO {
    private Long id;
    private String reportType;
    private String summary;
    private Double wellnessScore;
    private Instant generatedAt;
}

