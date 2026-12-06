package manav.moodbackend.service;

import manav.moodbackend.dto.AnalyticsDashboardDTO;
import manav.moodbackend.dto.MoodTrendPoint;
import manav.moodbackend.entity.Journal;
import manav.moodbackend.entity.Mood;
import manav.moodbackend.repository.JournalRepository;
import manav.moodbackend.repository.MoodRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final MoodRepository moodRepository;
    private final JournalRepository journalRepository;

    public AnalyticsService(MoodRepository moodRepository, JournalRepository journalRepository) {
        this.moodRepository = moodRepository;
        this.journalRepository = journalRepository;
    }

    public AnalyticsDashboardDTO getDashboard(Long userId) {
        // look back 30 days
        Instant since = Instant.now().minusSeconds(30L * 24 * 60 * 60);
        List<Mood> moods = moodRepository.findByUserIdSince(userId, since);

        double avgMood = moods.stream()
                .filter(m -> m.getMoodScore() != null)
                .mapToInt(Mood::getMoodScore)
                .average().orElse(0.0);

        double avgStress = moods.stream()
                .filter(m -> m.getStressLevel() != null)
                .mapToInt(Mood::getStressLevel)
                .average().orElse(0.0);

        double avgEnergy = moods.stream()
                .filter(m -> m.getEnergyLevel() != null)
                .mapToInt(Mood::getEnergyLevel)
                .average().orElse(0.0);

        List<MoodTrendPoint> trend = moods.stream()
                .map(m -> MoodTrendPoint.builder()
                        .timestamp(m.getCreatedAt())
                        .moodScore(m.getMoodScore())
                        .build())
                .collect(Collectors.toList());

        List<Journal> journals = journalRepository.findByUserIdOrderByCreatedAtDesc(userId);
        // compute journal consistency over last 30 days
        Map<LocalDate, List<Journal>> byDay = journals.stream()
                .filter(j -> j.getCreatedAt() != null && j.getCreatedAt().isAfter(since))
                .collect(Collectors.groupingBy(j -> LocalDate.ofInstant(j.getCreatedAt(), ZoneOffset.UTC)));

        int daysWithJournal = byDay.size();
        int consistencyPercent = (int) Math.round((daysWithJournal / 30.0) * 100);

        return AnalyticsDashboardDTO.builder()
                .averageMoodScore(avgMood)
                .averageStressLevel(avgStress)
                .averageEnergyLevel(avgEnergy)
                .moodTrend(trend)
                .journalConsistencyPercent(consistencyPercent)
                .build();
    }
}

