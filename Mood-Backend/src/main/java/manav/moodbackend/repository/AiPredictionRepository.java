package manav.moodbackend.repository;

import manav.moodbackend.entity.AiPrediction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AiPredictionRepository extends JpaRepository<AiPrediction, Long> {
    List<AiPrediction> findByUserIdOrderByGeneratedAtDesc(Long userId);
}

