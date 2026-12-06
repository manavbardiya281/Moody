package manav.moodbackend;

import manav.moodbackend.dto.AnalyticsDashboardDTO;
import manav.moodbackend.service.AnalyticsService;
import manav.moodbackend.service.BehaviourService;
import manav.moodbackend.repository.BehaviourAnalysisRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import static org.junit.jupiter.api.Assertions.*;

public class BehaviourServiceTest {

    private BehaviourAnalysisRepository behaviourAnalysisRepository;
    private AnalyticsService analyticsService;
    private BehaviourService behaviourService;

    @BeforeEach
    void setup() {
        behaviourAnalysisRepository = Mockito.mock(BehaviourAnalysisRepository.class);
        analyticsService = Mockito.mock(AnalyticsService.class);
        behaviourService = new BehaviourService(behaviourAnalysisRepository, analyticsService);
    }

    @Test
    void testAnalyze() {
        AnalyticsDashboardDTO dto = AnalyticsDashboardDTO.builder()
                .averageMoodScore(7.0)
                .averageStressLevel(2.0)
                .journalConsistencyPercent(50)
                .build();
        Mockito.when(analyticsService.getDashboard(Mockito.anyLong())).thenReturn(dto);

        var res = behaviourService.analyze(1L);
        assertNotNull(res);
        assertTrue(res.getBehaviourScore() >= 0);
    }
}

