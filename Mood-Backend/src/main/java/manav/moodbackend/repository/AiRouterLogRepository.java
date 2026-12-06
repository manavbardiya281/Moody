package manav.moodbackend.repository;

import manav.moodbackend.entity.AiRouterLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AiRouterLogRepository extends JpaRepository<AiRouterLog, Long> {
	long countByUserIdIn(java.util.List<Long> userIds);
}


