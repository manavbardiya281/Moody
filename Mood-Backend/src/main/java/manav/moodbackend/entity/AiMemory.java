package manav.moodbackend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Entity
@Table(name = "ai_memory")
@Data
@NoArgsConstructor
public class AiMemory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "memory_type")
    private String memoryType; // e.g., journal, goal, preference

    @Column(name = "embedding_id")
    private String embeddingId; // id in vector store

    @Column(columnDefinition = "TEXT")
    private String summary;

    private Instant createdAt = Instant.now();
}

