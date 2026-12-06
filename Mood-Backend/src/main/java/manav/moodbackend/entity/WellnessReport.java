package manav.moodbackend.entity;

import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "wellness_reports")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WellnessReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    private String reportType; // WEEKLY or MONTHLY

    @Column(columnDefinition = "TEXT")
    private String summary;

    private Double wellnessScore;

    @CreationTimestamp
    private Instant generatedAt;
}

