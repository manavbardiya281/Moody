package manav.moodbackend.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;

@Service
public class OpenAiService {
    private static final Logger log = LoggerFactory.getLogger(OpenAiService.class);
    private final String apiKey;
    private final ObjectMapper mapper = new ObjectMapper();

    public OpenAiService() {
        this.apiKey = System.getenv().getOrDefault("OPENAI_API_KEY", "");
    }

    public boolean isEnabled() {
        return apiKey != null && !apiKey.isBlank();
    }

    public String summarize(List<String> texts) {
        if (!isEnabled()) {
            log.info("OpenAI API key not configured; falling back to basic summary");
            return basicSummary(texts);
        }

        try {
            String prompt = "Summarize the following user journal entries into a concise weekly summary:\n" + String.join("\n", texts);

            HttpClient client = HttpClient.newHttpClient();
            String body = mapper.writeValueAsString(java.util.Map.of(
                    "model", "gpt-3.5-turbo",
                    "messages", List.of(java.util.Map.of("role", "user", "content", prompt)),
                    "max_tokens", 500
            ));

            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create("https://api.openai.com/v1/chat/completions"))
                    .timeout(Duration.ofSeconds(30))
                    .header("Content-Type", "application/json")
                    .header("Authorization", "Bearer " + apiKey)
                    .POST(HttpRequest.BodyPublishers.ofString(body))
                    .build();

            HttpResponse<String> resp = client.send(req, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() >= 200 && resp.statusCode() < 300) {
                JsonNode root = mapper.readTree(resp.body());
                JsonNode msg = root.path("choices").get(0).path("message").path("content");
                return msg.asText();
            } else {
                log.warn("OpenAI API returned status {}: {}", resp.statusCode(), resp.body());
                return basicSummary(texts);
            }
        } catch (Exception ex) {
            log.error("OpenAI summarization failed: {}", ex.getMessage());
            return basicSummary(texts);
        }
    }

    private String basicSummary(List<String> texts) {
        if (texts == null || texts.isEmpty()) return "No recent entries.";
        // return first 200 chars of concatenated texts
        String all = String.join(" \n", texts);
        return all.length() <= 300 ? all : all.substring(0, 300) + "...";
    }
}

