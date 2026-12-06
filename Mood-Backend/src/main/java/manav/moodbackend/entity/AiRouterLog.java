package manav.moodbackend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Entity
@Table(name = "ai_router_logs")
@Data
@NoArgsConstructor
public class AiRouterLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    private String model;

    private Long responseTimeMs;

    private Integer tokens;

    private Double cost;

    private String status;

    private Instant createdAt = Instant.now();
}

