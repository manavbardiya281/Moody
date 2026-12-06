package manav.moodbackend.dto;

import lombok.*;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PredictionResponseDTO {
    private String predictedMood;
    private Double confidence;
    private Instant predictionDate;
}

