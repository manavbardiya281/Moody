package manav.moodbackend.service;

import manav.moodbackend.entity.DoctorNote;
import manav.moodbackend.entity.User;
import manav.moodbackend.repository.DoctorNoteRepository;
import manav.moodbackend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class DoctorService {

    private final UserRepository userRepository;
    private final DoctorNoteRepository doctorNoteRepository;

    public DoctorService(UserRepository userRepository, DoctorNoteRepository doctorNoteRepository) {
        this.userRepository = userRepository;
        this.doctorNoteRepository = doctorNoteRepository;
    }

    public List<User> listPatients() {
        // Placeholder: return all verified users; real implementation filters by consent
        return userRepository.findAll();
    }

    public Map<String, Object> getPatientDetails(Long id) {
        var uOpt = userRepository.findById(id);
        if (uOpt.isEmpty()) return null;
        User u = uOpt.get();
        var notes = doctorNoteRepository.findByUserIdOrderByCreatedAtDesc(id);
        return Map.of("user", u, "notes", notes);
    }

    public DoctorNote addNote(DoctorNote note) {
        return doctorNoteRepository.save(note);
    }
}

