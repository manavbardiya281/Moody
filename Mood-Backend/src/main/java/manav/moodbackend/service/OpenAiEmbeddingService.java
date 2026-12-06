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
import java.util.ArrayList;
import java.util.List;

@Service
public class OpenAiEmbeddingService {
    private static final Logger log = LoggerFactory.getLogger(OpenAiEmbeddingService.class);
    private final String apiKey;
    private final ObjectMapper mapper = new ObjectMapper();

    public OpenAiEmbeddingService() {
        this.apiKey = System.getenv().getOrDefault("OPENAI_API_KEY", "");
    }

    public boolean isEnabled() {
        return apiKey != null && !apiKey.isBlank();
    }

    // returns embedding vector as List<Double> or empty list on failure
    public List<Double> embedText(String text) {
        if (!isEnabled()) {
            log.debug("OpenAI embeddings disabled (no API key)");
            return new ArrayList<>();
        }
        try {
            HttpClient client = HttpClient.newHttpClient();
            String body = mapper.writeValueAsString(java.util.Map.of(
                    "model", "text-embedding-3-small",
                    "input", text
            ));

            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create("https://api.openai.com/v1/embeddings"))
                    .timeout(Duration.ofSeconds(20))
                    .header("Content-Type", "application/json")
                    .header("Authorization", "Bearer " + apiKey)
                    .POST(HttpRequest.BodyPublishers.ofString(body))
                    .build();

            HttpResponse<String> resp = client.send(req, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() >= 200 && resp.statusCode() < 300) {
                JsonNode root = mapper.readTree(resp.body());
                JsonNode emb = root.path("data").get(0).path("embedding");
                List<Double> vec = new ArrayList<>();
                for (JsonNode v : emb) vec.add(v.asDouble());
                return vec;
            } else {
                log.warn("OpenAI embeddings returned status {}: {}", resp.statusCode(), resp.body());
                return new ArrayList<>();
            }
        } catch (Exception ex) {
            log.error("OpenAI embedding failed: {}", ex.getMessage());
            return new ArrayList<>();
        }
    }
}

