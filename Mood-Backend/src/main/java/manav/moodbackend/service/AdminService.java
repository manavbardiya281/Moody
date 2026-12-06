package manav.moodbackend.service;

import manav.moodbackend.entity.AiMetric;
import manav.moodbackend.entity.User;
import manav.moodbackend.repository.AiMetricRepository;
import manav.moodbackend.repository.JournalRepository;
import manav.moodbackend.repository.MoodRepository;
import manav.moodbackend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final MoodRepository moodRepository;
    private final JournalRepository journalRepository;
    private final AiMetricRepository aiMetricRepository;

    public AdminService(UserRepository userRepository, MoodRepository moodRepository, JournalRepository journalRepository, AiMetricRepository aiMetricRepository) {
        this.userRepository = userRepository;
        this.moodRepository = moodRepository;
        this.journalRepository = journalRepository;
        this.aiMetricRepository = aiMetricRepository;
    }

    public Map<String, Object> getDashboard() {
        Map<String, Object> m = new HashMap<>();
        long totalUsers = userRepository.count();
        long moods = moodRepository.count();
        long journals = journalRepository.count();
        List<AiMetric> aiMetrics = aiMetricRepository.findTop100ByOrderByCreatedAtDesc();

        m.put("totalUsers", totalUsers);
        m.put("moodEntries", moods);
        m.put("journalEntries", journals);
        m.put("recentAiMetrics", aiMetrics);
        return m;
    }

    public List<User> listUsers() {
        return userRepository.findAll();
    }

    public User updateUserStatus(Long id, boolean isActive) {
        var uOpt = userRepository.findById(id);
        if (uOpt.isEmpty()) return null;
        User u = uOpt.get();
        u.setIsActive(isActive);
        return userRepository.save(u);
    }
}

