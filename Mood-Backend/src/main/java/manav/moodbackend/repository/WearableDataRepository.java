package manav.moodbackend.repository;

import manav.moodbackend.entity.WearableData;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WearableDataRepository extends JpaRepository<WearableData, Long> {
    List<WearableData> findByUserIdOrderByRecordedAtDesc(Long userId);
}

