package manav.moodbackend.dto;

import lombok.*;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GoalResponseDTO {
    private Long id;
    private String goal;
    private String target;
    private Double progress;
    private String status;
    private Instant createdAt;
}

