package manav.moodbackend.service;

import manav.moodbackend.entity.User;
import manav.moodbackend.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class ScheduledTasks {

    private static final Logger log = LoggerFactory.getLogger(ScheduledTasks.class);

    private final UserRepository userRepository;
    private final PredictionService predictionService;
    private final BehaviourService behaviourService;

    public ScheduledTasks(UserRepository userRepository, PredictionService predictionService, BehaviourService behaviourService) {
        this.userRepository = userRepository;
        this.predictionService = predictionService;
        this.behaviourService = behaviourService;
    }

    // Run every day at 02:00 AM
    @Scheduled(cron = "0 0 2 * * ?")
    public void runDailyAiJobs() {
        log.info("Running daily AI scheduled jobs: predictions and behaviour analyses");
        List<User> users = userRepository.findAll();
        for (User u : users) {
            try {
                predictionService.predictTomorrowMood(u.getId());
                behaviourService.analyze(u.getId());
            } catch (Exception ex) {
                log.error("Failed to run AI job for user {}: {}", u.getId(), ex.getMessage());
            }
        }
        log.info("Daily AI scheduled jobs completed");
    }
}

