package manav.moodbackend.service.vector;

import java.util.List;

public interface VectorStore {
    void indexDocument(String id, String text);
    List<String> query(String text, int topK);
}

