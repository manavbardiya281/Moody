package manav.moodbackend.service;

import manav.moodbackend.dto.AnalyticsDashboardDTO;
import manav.moodbackend.dto.HealthSyncRequest;
import manav.moodbackend.entity.User;
import manav.moodbackend.entity.WearableData;
import manav.moodbackend.repository.WearableDataRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class HealthService {

    private final WearableDataRepository wearableDataRepository;
    private final UserService userService;
    private final AnalyticsService analyticsService;

    public HealthService(WearableDataRepository wearableDataRepository, UserService userService, AnalyticsService analyticsService) {
        this.wearableDataRepository = wearableDataRepository;
        this.userService = userService;
        this.analyticsService = analyticsService;
    }

    public WearableData syncHealthData(String username, HealthSyncRequest req) {
        User user = userService.findByEmail(username);
        if (user == null) return null;

        WearableData wd = WearableData.builder()
                .user(user)
                .steps(req.getSteps())
                .heartRate(req.getHeartRate())
                .sleepMinutes(req.getSleepMinutes())
                .calories(req.getCalories())
                .distanceMeters(req.getDistanceMeters())
                .exerciseSessions(req.getExerciseSessions())
                .activeMinutes(req.getActiveMinutes())
                .recordedAt(req.getRecordedAt() != null ? req.getRecordedAt() : Instant.now())
                .build();

        return wearableDataRepository.save(wd);
    }

    public AnalyticsDashboardDTO getDashboardForUser(String username) {
        User user = userService.findByEmail(username);
        if (user == null) return null;
        return analyticsService.getDashboard(user.getId());
    }
}

