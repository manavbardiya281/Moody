package manav.moodbackend.repository;

import manav.moodbackend.entity.Mood;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;

public interface MoodRepository extends JpaRepository<Mood, Long> {

    List<Mood> findByUserIdOrderByCreatedAtDesc(Long userId);

    @Query("SELECT m FROM Mood m WHERE m.userId = :userId AND m.createdAt >= :since ORDER BY m.createdAt ASC")
    List<Mood> findByUserIdSince(@Param("userId") Long userId, @Param("since") Instant since);
}

