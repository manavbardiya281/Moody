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
public class MoodDTO {
    private Long id;
    private Long userId;
    private String mood;
    private String emoji;
    private Integer moodScore;
    private Integer stressLevel;
    private Integer energyLevel;
    private String note;
    private Instant createdAt;
}
