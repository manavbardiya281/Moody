package manav.moodbackend.repository;

import manav.moodbackend.entity.SosHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SosHistoryRepository extends JpaRepository<SosHistory, Long> {
    List<SosHistory> findByUserIdOrderByTriggeredAtDesc(Long userId);
}

