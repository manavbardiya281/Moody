package manav.moodbackend.service.vector;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import manav.moodbackend.service.OpenAiEmbeddingService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * A minimal Pinecone-backed VectorStore implementation that uses the OpenAI embedding service
 * and calls Pinecone's HTTP upsert/query endpoints. Requires environment variables:
 * PINECONE_API_URL (full base URL, e.g. https://<index>-<project>.svc.us-east1.pinecone.io)
 * PINECONE_API_KEY
 */
public class PineconeVectorStore implements VectorStore {
    private static final Logger log = LoggerFactory.getLogger(PineconeVectorStore.class);
    private final String apiUrl;
    private final String apiKey;
    private final OpenAiEmbeddingService embeddingService;
    private final ObjectMapper mapper = new ObjectMapper();

    public PineconeVectorStore(OpenAiEmbeddingService embeddingService) {
        this.apiUrl = System.getenv().getOrDefault("PINECONE_API_URL", "");
        this.apiKey = System.getenv().getOrDefault("PINECONE_API_KEY", "");
        this.embeddingService = embeddingService;
    }

    private boolean enabled() {
        return apiUrl != null && !apiUrl.isBlank() && apiKey != null && !apiKey.isBlank() && embeddingService.isEnabled();
    }

    @Override
    public void indexDocument(String id, String text) {
        if (!enabled()) {
            log.debug("Pinecone not configured; skipping index for {}", id);
            return;
        }

        try {
            List<Double> vec = embeddingService.embedText(text == null ? "" : text);
            if (vec.isEmpty()) {
                log.warn("Embedding empty for id {}, skipping upsert", id);
                return;
            }

            HttpClient client = HttpClient.newHttpClient();
            String body = mapper.writeValueAsString(Map.of(
                    "vectors", List.of(Map.of(
                            "id", id,
                            "values", vec
                    ))
            ));

            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create(apiUrl + "/vectors/upsert"))
                    .timeout(Duration.ofSeconds(20))
                    .header("Content-Type", "application/json")
                    .header("Api-Key", apiKey)
                    .POST(HttpRequest.BodyPublishers.ofString(body))
                    .build();

            HttpResponse<String> resp = client.send(req, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() < 200 || resp.statusCode() >= 300) {
                log.warn("Pinecone upsert failed {}: {}", resp.statusCode(), resp.body());
            }
        } catch (Exception ex) {
            log.error("Pinecone upsert exception: {}", ex.getMessage());
        }
    }

    @Override
    public List<String> query(String text, int topK) {
        if (!enabled()) {
            log.debug("Pinecone not configured; returning empty query result");
            return new ArrayList<>();
        }
        try {
            List<Double> vec = embeddingService.embedText(text == null ? "" : text);
            if (vec.isEmpty()) return new ArrayList<>();

            HttpClient client = HttpClient.newHttpClient();
            String body = mapper.writeValueAsString(Map.of(
                    "vector", vec,
                    "topK", topK,
                    "includeValues", false,
                    "includeMetadata", false
            ));

            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create(apiUrl + "/query"))
                    .timeout(Duration.ofSeconds(20))
                    .header("Content-Type", "application/json")
                    .header("Api-Key", apiKey)
                    .POST(HttpRequest.BodyPublishers.ofString(body))
                    .build();

            HttpResponse<String> resp = client.send(req, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() >= 200 && resp.statusCode() < 300) {
                JsonNode root = mapper.readTree(resp.body());
                JsonNode matches = root.path("matches");
                List<String> ids = new ArrayList<>();
                for (JsonNode m : matches) {
                    ids.add(m.path("id").asText());
                }
                return ids;
            } else {
                log.warn("Pinecone query failed {}: {}", resp.statusCode(), resp.body());
                return new ArrayList<>();
            }
        } catch (Exception ex) {
            log.error("Pinecone query exception: {}", ex.getMessage());
            return new ArrayList<>();
        }
    }
}

