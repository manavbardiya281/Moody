package manav.moodbackend.service;

import manav.moodbackend.service.OpenAiEmbeddingService;
import manav.moodbackend.service.vector.InMemoryVectorStore;
import manav.moodbackend.service.vector.PineconeVectorStore;
import manav.moodbackend.service.vector.VectorStore;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmbeddingService {
    private static final Logger log = LoggerFactory.getLogger(EmbeddingService.class);

    private final OpenAiService openAiService;
    private final OpenAiEmbeddingService openAiEmbeddingService;
    private final VectorStore vectorStore;

    public EmbeddingService(OpenAiService openAiService, OpenAiEmbeddingService openAiEmbeddingService) {
        this.openAiService = openAiService;
        this.openAiEmbeddingService = openAiEmbeddingService;
        // If Pinecone is configured, prefer it; otherwise fall back to in-memory store
        String pineconeUrl = System.getenv().getOrDefault("PINECONE_API_URL", "");
        if (pineconeUrl != null && !pineconeUrl.isBlank()) {
            this.vectorStore = new PineconeVectorStore(openAiEmbeddingService);
        } else {
            this.vectorStore = new InMemoryVectorStore();
        }
    }

    public void index(String id, String text) {
        // If OpenAI embeddings are available, we would compute and store vector; for now store raw text.
        vectorStore.indexDocument(id, text);
    }

    public List<String> query(String text, int topK) {
        return vectorStore.query(text, topK);
    }
}


