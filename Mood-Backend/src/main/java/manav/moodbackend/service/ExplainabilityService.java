package manav.moodbackend.service;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExplainabilityService {

    private final OpenAiService openAiService;

    public ExplainabilityService(OpenAiService openAiService) {
        this.openAiService = openAiService;
    }

    // Produce a short human-readable explanation for a given recommendation or prediction.
    public String explainPrediction(String predictedMood, double confidence) {
        String base = String.format("Predicted mood: %s (confidence: %.0f%%). This is based on recent mood and activity trends.", predictedMood, confidence * 100);
        // If OpenAI is available, request a slightly more natural explanation
        if (openAiService.isEnabled()) {
            String prompt = "Provide a short explanation for this prediction: \n" + base;
            return openAiService.summarize(List.of(prompt));
        }
        return base;
    }
}


