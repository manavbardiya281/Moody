package manav.moodbackend.service;

import lombok.RequiredArgsConstructor;
import manav.moodbackend.dto.MoodDTO;
import manav.moodbackend.entity.Mood;
import manav.moodbackend.repository.MoodRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MoodService {

    private final MoodRepository moodRepository;

    @Transactional
    public MoodDTO saveMood(Long userId, MoodDTO dto) {
        Mood mood = Mood.builder()
                .userId(userId)
                .mood(dto.getMood())
                .emoji(dto.getEmoji())
                .moodScore(dto.getMoodScore())
                .stressLevel(dto.getStressLevel())
                .energyLevel(dto.getEnergyLevel())
                .note(dto.getNote())
                .build();
        Mood saved = moodRepository.save(mood);
        return toDTO(saved);
    }

    public MoodDTO getTodayMood(Long userId) {
        List<Mood> moods = moodRepository.findByUserIdOrderByCreatedAtDesc(userId);
        LocalDate today = LocalDate.now();
        Optional<Mood> todayMood = moods.stream().filter(m -> {
            if (m.getCreatedAt() == null) return false;
            LocalDate moodDate = m.getCreatedAt().atZone(ZoneId.systemDefault()).toLocalDate();
            return moodDate.equals(today);
        }).findFirst();

        return todayMood.map(this::toDTO).orElse(null);
    }

    public List<MoodDTO> getMoodHistory(Long userId) {
        List<Mood> moods = moodRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return moods.stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Transactional
    public boolean deleteMood(Long id, Long userId) {
        Optional<Mood> opt = moodRepository.findById(id);
        if (opt.isPresent() && opt.get().getUserId().equals(userId)) {
            moodRepository.deleteById(id);
            return true;
        }
        return false;
    }

    private MoodDTO toDTO(Mood mood) {
        return MoodDTO.builder()
                .id(mood.getId())
                .userId(mood.getUserId())
                .mood(mood.getMood())
                .emoji(mood.getEmoji())
                .moodScore(mood.getMoodScore())
                .stressLevel(mood.getStressLevel())
                .energyLevel(mood.getEnergyLevel())
                .note(mood.getNote())
                .createdAt(mood.getCreatedAt())
                .build();
    }
}
