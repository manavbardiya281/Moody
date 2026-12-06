package manav.moodbackend.entity;

import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "sos_history")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SosHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    private Double latitude;

    private Double longitude;

    private String status; // TRIGGERED, NOTIFIED, RESOLVED

    @CreationTimestamp
    private Instant triggeredAt;
}

