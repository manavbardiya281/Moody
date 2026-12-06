package manav.moodbackend.repository;

import manav.moodbackend.entity.AiMetric;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AiMetricRepository extends JpaRepository<AiMetric, Long> {
    List<AiMetric> findTop100ByOrderByCreatedAtDesc();
}

