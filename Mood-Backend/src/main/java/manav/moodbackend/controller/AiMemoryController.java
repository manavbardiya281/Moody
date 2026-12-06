package manav.moodbackend.controller;

import manav.moodbackend.entity.AiMemory;
import manav.moodbackend.service.AiMemoryService;
import manav.moodbackend.service.EmbeddingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/ai")
public class AiMemoryController {
    private final AiMemoryService memoryService;
    private final EmbeddingService embeddingService;

    public AiMemoryController(AiMemoryService memoryService, EmbeddingService embeddingService) {
        this.memoryService = memoryService;
        this.embeddingService = embeddingService;
    }

    @GetMapping("/memory")
    public ResponseEntity<List<AiMemory>> getMemory(@RequestParam Long userId) {
        return ResponseEntity.ok(memoryService.findByUser(userId));
    }

    @PostMapping("/search")
    public ResponseEntity<List<String>> search(@RequestBody SearchRequest req) {
        List<String> ids = embeddingService.query(req.getQuery(), req.getTopK());
        // find memory summaries by embedding id
        List<String> summaries = memoryService.findByUser(req.getUserId()).stream()
                .filter(m -> ids.contains(m.getEmbeddingId()))
                .map(AiMemory::getSummary)
                .collect(Collectors.toList());
        return ResponseEntity.ok(summaries);
    }

    public static class SearchRequest {
        private Long userId;
        private String query;
        private int topK = 5;

        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
        public String getQuery() { return query; }
        public void setQuery(String query) { this.query = query; }
        public int getTopK() { return topK; }
        public void setTopK(int topK) { this.topK = topK; }
    }
}

