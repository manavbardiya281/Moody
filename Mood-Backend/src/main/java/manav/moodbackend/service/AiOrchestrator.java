package manav.moodbackend.service;

import manav.moodbackend.service.agents.AiAgent;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class AiOrchestrator {
    private final Map<String, AiAgent> agents;

    public AiOrchestrator(Map<String, AiAgent> agents) {
        this.agents = agents;
    }

    // route to a named agent
    public String orchestrate(String agentName, String input, Long userId) {
        AiAgent agent = agents.get(agentName);
        if (agent == null) return "Agent not found: " + agentName;
        return agent.handle(input, userId);
    }
}

