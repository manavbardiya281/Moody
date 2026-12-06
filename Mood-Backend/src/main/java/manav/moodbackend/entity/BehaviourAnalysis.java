package manav.moodbackend.entity;

import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "behaviour_analysis")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BehaviourAnalysis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    private Double behaviourScore;

    private String stressPattern;

    private String sleepPattern;

    private String activityPattern;

    @CreationTimestamp
    private Instant generatedAt;
}

