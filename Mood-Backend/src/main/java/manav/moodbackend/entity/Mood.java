package manav.moodbackend.entity;

import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "moods")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Mood {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    private String mood; // e.g., Happy, Sad

    private String emoji;

    private Integer moodScore;

    private Integer stressLevel;

    private Integer energyLevel;

    @Column(columnDefinition = "TEXT")
    private String note;

    @CreationTimestamp
    private Instant createdAt;
}

