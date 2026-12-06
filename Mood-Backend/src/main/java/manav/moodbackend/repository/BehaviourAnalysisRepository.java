package manav.moodbackend.repository;

import manav.moodbackend.entity.BehaviourAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BehaviourAnalysisRepository extends JpaRepository<BehaviourAnalysis, Long> {
    List<BehaviourAnalysis> findByUserIdOrderByGeneratedAtDesc(Long userId);
}

