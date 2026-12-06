package manav.moodbackend.service.agents;

import manav.moodbackend.service.PredictionService;
import org.springframework.stereotype.Component;

@Component
public class MoodAgent implements AiAgent {
    private final PredictionService predictionService;

    public MoodAgent(PredictionService predictionService) {
        this.predictionService = predictionService;
    }

    @Override
    public String handle(String input, Long userId) {
        // call existing PredictionService.predictTomorrowMood and return a short summary
        var pred = predictionService.predictTomorrowMood(userId);
        return "Predicted mood: " + pred.getPredictedMood() + " (confidence=" + pred.getConfidence() + ")";
    }
}


