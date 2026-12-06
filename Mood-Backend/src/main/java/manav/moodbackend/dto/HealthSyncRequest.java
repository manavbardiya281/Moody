package manav.moodbackend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HealthSyncRequest {
    private Long steps;
    private Integer heartRate;
    private Integer sleepMinutes;
    private Integer calories;
    private Double distanceMeters;
    private Integer exerciseSessions;
    private Integer activeMinutes;
    private Instant recordedAt;
}

