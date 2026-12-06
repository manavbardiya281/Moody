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
public class JournalDTO {
    private Long id;
    private Long userId;
    private String title;
    private String content;
    private String mood;
    private Integer stressLevel;
    private Double sleepHours;
    private Integer energyLevel;
    private String tags;
    private Instant createdAt;
    private Instant updatedAt;
}
