package manav.moodbackend.service.agents;

public interface AiAgent {
    // process a request and return a text response
    String handle(String input, Long userId);
}

