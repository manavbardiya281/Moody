package manav.moodbackend.entity;

import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "ai_metrics")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AiMetric {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String model;

    private Double responseTime;

    private Integer tokens;

    private String status;

    @CreationTimestamp
    private Instant createdAt;
}

