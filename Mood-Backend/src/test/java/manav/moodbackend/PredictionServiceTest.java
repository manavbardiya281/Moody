package manav.moodbackend;

import manav.moodbackend.entity.Mood;
import manav.moodbackend.repository.AiPredictionRepository;
import manav.moodbackend.repository.MoodRepository;
import manav.moodbackend.service.PredictionService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.time.Instant;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

public class PredictionServiceTest {

    private MoodRepository moodRepository;
    private AiPredictionRepository aiPredictionRepository;
    private PredictionService predictionService;

    @BeforeEach
    void setup() {
        moodRepository = Mockito.mock(MoodRepository.class);
        aiPredictionRepository = Mockito.mock(AiPredictionRepository.class);
        predictionService = new PredictionService(moodRepository, aiPredictionRepository);
    }

    @Test
    void testPredictTomorrowMood() {
        Mood m1 = Mood.builder().moodScore(8).createdAt(Instant.now()).build();
        Mood m2 = Mood.builder().moodScore(7).createdAt(Instant.now()).build();
        Mockito.when(moodRepository.findByUserIdSince(Mockito.anyLong(), Mockito.any())).thenReturn(List.of(m1, m2));

        var res = predictionService.predictTomorrowMood(1L);
        assertNotNull(res);
        assertTrue(res.getPredictedMood().contains("Positive") || res.getPredictedMood().contains("Very Positive"));
        assertNotNull(res.getConfidence());
    }
}

