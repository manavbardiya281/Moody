package manav.moodbackend.repository;

import manav.moodbackend.entity.DoctorNote;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DoctorNoteRepository extends JpaRepository<DoctorNote, Long> {
    List<DoctorNote> findByUserIdOrderByCreatedAtDesc(Long userId);
}

