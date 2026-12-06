package manav.moodbackend.dto;

import lombok.*;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MoodTrendPoint {
    private Instant timestamp;
    private Integer moodScore;
}

