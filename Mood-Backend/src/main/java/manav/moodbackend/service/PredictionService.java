package manav.moodbackend.service;

import manav.moodbackend.dto.PredictionResponseDTO;
import manav.moodbackend.entity.AiPrediction;
import manav.moodbackend.repository.AiPredictionRepository;
import manav.moodbackend.repository.MoodRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class PredictionService {

    private final MoodRepository moodRepository;
    private final AiPredictionRepository aiPredictionRepository;

    public PredictionService(MoodRepository moodRepository, AiPredictionRepository aiPredictionRepository) {
        this.moodRepository = moodRepository;
        this.aiPredictionRepository = aiPredictionRepository;
    }

    public PredictionResponseDTO predictTomorrowMood(Long userId) {
        // Simple heuristic: average last 7 days moodScore -> map to mood label
        Instant since = Instant.now().minusSeconds(7L * 24 * 60 * 60);
        List<manav.moodbackend.entity.Mood> moods = moodRepository.findByUserIdSince(userId, since);
        double avg = moods.stream().filter(m -> m.getMoodScore() != null).mapToInt(m -> m.getMoodScore()).average().orElse(5.0);

        String label = moodLabel(avg);
        double confidence = Math.min(0.99, Math.max(0.05, Math.abs(avg - 5.0) / 5.0));

        AiPrediction p = AiPrediction.builder()
                .userId(userId)
                .predictionDate(Instant.now())
                .predictedMood(label)
                .confidence(confidence)
                .build();
        aiPredictionRepository.save(p);

        return PredictionResponseDTO.builder()
                .predictedMood(label)
                .confidence(confidence)
                .predictionDate(p.getPredictionDate())
                .build();
    }

    private String moodLabel(double score) {
        // assume score 0-10
        if (score >= 8) return "Very Positive";
        if (score >= 6) return "Positive";
        if (score >= 4) return "Neutral";
        if (score >= 2) return "Negative";
        return "Very Negative";
    }
}

