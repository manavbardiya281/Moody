package manav.moodbackend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Entity
@Table(name = "ai_cache")
@Data
@NoArgsConstructor
public class AiCache {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String promptHash;

    @Column(columnDefinition = "TEXT")
    private String response;

    private Instant expiresAt;

    private Instant createdAt = Instant.now();
}

