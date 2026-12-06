package manav.moodbackend.service;

import manav.moodbackend.entity.AiRouterLog;
import manav.moodbackend.repository.AiRouterLogRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;

@Service
public class AiRouterService {
    private static final Logger log = LoggerFactory.getLogger(AiRouterService.class);

    private final AiRouterLogRepository logRepository;
    private final OpenAiService openAiService;

    public AiRouterService(AiRouterLogRepository logRepository, OpenAiService openAiService) {
        this.logRepository = logRepository;
        this.openAiService = openAiService;
    }

    // Basic routing: for now route everything to OpenAI when available, else fallback to basic summary
    public String route(String payload, Long userId) {
        Instant start = Instant.now();
        String modelUsed = openAiService.isEnabled() ? "openai-gpt" : "fallback";
        String result = openAiService.isEnabled() ? openAiService.summarize(java.util.List.of(payload)) : "[offline] " + payload;
        long elapsed = Duration.between(start, Instant.now()).toMillis();

        AiRouterLog l = new AiRouterLog();
        l.setUserId(userId);
        l.setModel(modelUsed);
        l.setResponseTimeMs(elapsed);
        l.setStatus("OK");
        logRepository.save(l);

        log.info("AI routed to {} for user {} ({}ms)", modelUsed, userId, elapsed);
        return result;
    }
}

