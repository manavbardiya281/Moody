package manav.moodbackend.service;

import manav.moodbackend.entity.BehaviourAnalysis;
import manav.moodbackend.repository.BehaviourAnalysisRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BehaviourService {

    private final BehaviourAnalysisRepository behaviourAnalysisRepository;
    private final AnalyticsService analyticsService;

    public BehaviourService(BehaviourAnalysisRepository behaviourAnalysisRepository, AnalyticsService analyticsService) {
        this.behaviourAnalysisRepository = behaviourAnalysisRepository;
        this.analyticsService = analyticsService;
    }

    public BehaviourAnalysis analyze(Long userId) {
        // Simple wrapper: compute dashboard then map to behaviour score
        var dashboard = analyticsService.getDashboard(userId);
        double mood = dashboard.getAverageMoodScore() == null ? 0.0 : dashboard.getAverageMoodScore();
        double stress = dashboard.getAverageStressLevel() == null ? 0.0 : dashboard.getAverageStressLevel();

        double score = Math.max(0.0, Math.min(100.0, (mood * 10) - (stress * 5) + dashboard.getJournalConsistencyPercent() * 0.2));

        BehaviourAnalysis ba = BehaviourAnalysis.builder()
                .userId(userId)
                .behaviourScore(score)
                .stressPattern("weekday-increase")
                .sleepPattern("irregular")
                .activityPattern("low")
                .build();
        behaviourAnalysisRepository.save(ba);
        return ba;
    }

    public List<BehaviourAnalysis> history(Long userId) {
        return behaviourAnalysisRepository.findByUserIdOrderByGeneratedAtDesc(userId);
    }
}

