package manav.moodbackend.entity;

import lombok.*;
import org.hibernate.annotations.UpdateTimestamp;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "device_tokens")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeviceToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "firebase_token", nullable = false)
    private String firebaseToken;

    private String platform; // ANDROID, IOS

    @UpdateTimestamp
    private Instant updatedAt;
}

