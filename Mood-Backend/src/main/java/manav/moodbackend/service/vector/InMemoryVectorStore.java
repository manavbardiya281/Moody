package manav.moodbackend.service.vector;

import java.util.*;
import java.util.stream.Collectors;

public class InMemoryVectorStore implements VectorStore {

    // store id -> text
    private final Map<String, String> docs = new HashMap<>();

    @Override
    public void indexDocument(String id, String text) {
        docs.put(id, text);
    }

    @Override
    public List<String> query(String text, int topK) {
        // naive similarity: count overlapping words
        Set<String> qWords = Arrays.stream(text.toLowerCase().split("\\W+"))
                .filter(s -> s.length() > 0).collect(Collectors.toSet());

        return docs.entrySet().stream()
                .map(e -> Map.entry(e.getKey(), scoreOverlap(qWords, e.getValue())))
                .sorted((a, b) -> Double.compare(b.getValue(), a.getValue()))
                .limit(topK)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());
    }

    private double scoreOverlap(Set<String> qWords, String doc) {
        if (doc == null || doc.isEmpty()) return 0.0;
        Set<String> dWords = Arrays.stream(doc.toLowerCase().split("\\W+"))
                .filter(s -> s.length() > 0).collect(Collectors.toSet());
        long common = qWords.stream().filter(dWords::contains).count();
        return (double) common / (Math.max(1, dWords.size()));
    }
}

