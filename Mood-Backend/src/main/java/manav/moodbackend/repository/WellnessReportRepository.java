package manav.moodbackend.repository;

import manav.moodbackend.entity.WellnessReport;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WellnessReportRepository extends JpaRepository<WellnessReport, Long> {

    List<WellnessReport> findByUserIdOrderByGeneratedAtDesc(Long userId);

}

