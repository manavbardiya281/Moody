package manav.moodbackend.service;

import manav.moodbackend.entity.Goal;
import manav.moodbackend.repository.GoalRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GoalService {

    private final GoalRepository goalRepository;

    public GoalService(GoalRepository goalRepository) {
        this.goalRepository = goalRepository;
    }

    public Goal createGoal(Goal g) {
        return goalRepository.save(g);
    }

    public List<Goal> listGoals(Long userId) {
        return goalRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }
}

