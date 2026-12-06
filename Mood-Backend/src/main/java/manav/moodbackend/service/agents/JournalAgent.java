package manav.moodbackend.service.agents;

import manav.moodbackend.service.RagService;
import org.springframework.stereotype.Component;

@Component
public class JournalAgent implements AiAgent {
    private final RagService ragService;

    public JournalAgent(RagService ragService) {
        this.ragService = ragService;
    }

    @Override
    public String handle(String input, Long userId) {
        // return a RAG-based summary for the user
        return ragService.generateSummaryForUser(userId);
    }
}

