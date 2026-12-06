package manav.moodbackend.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;

@Entity
@Table(name = "wearable_data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WearableData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    private Long steps;

    // total sleep duration in minutes
    private Integer sleepMinutes;

    // average heart rate
    private Integer heartRate;

    private Integer calories;

    private Double distanceMeters;

    private Integer exerciseSessions;

    private Integer activeMinutes;

    @CreationTimestamp
    private Instant recordedAt;
}

