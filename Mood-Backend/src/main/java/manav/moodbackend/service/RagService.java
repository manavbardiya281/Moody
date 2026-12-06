package manav.moodbackend.service;

import manav.moodbackend.entity.Journal;
import manav.moodbackend.repository.JournalRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RagService {

    private static final Logger log = LoggerFactory.getLogger(RagService.class);

    private final JournalRepository journalRepository;
    private final EmbeddingService embeddingService;
    private final OpenAiService openAiService;

    public RagService(JournalRepository journalRepository, EmbeddingService embeddingService, OpenAiService openAiService) {
        this.journalRepository = journalRepository;
        this.embeddingService = embeddingService;
        this.openAiService = openAiService;
    }

    public String generateSummaryForUser(Long userId) {
        List<Journal> journals = journalRepository.findByUserIdOrderByCreatedAtDesc(userId);
        if (journals.isEmpty()) return "No journal entries found.";

        // index recent journals
        for (Journal j : journals) {
            embeddingService.index("journal-" + j.getId(), j.getContent() == null ? "" : j.getContent());
        }

        // query with a synthetic prompt to find relevant entries
        List<String> topIds = embeddingService.query("weekly summary", 5);
        List<String> texts = topIds.stream()
                .map(id -> {
                    // id format journal-<id>
                    try {
                        Long jid = Long.parseLong(id.replace("journal-", ""));
                        return journalRepository.findById(jid).map(Journal::getContent).orElse("");
                    } catch (Exception ex) {
                        return "";
                    }
                }).collect(Collectors.toList());

        // call OpenAI summarizer if available
        String summary = openAiService.summarize(texts);
        log.info("Generated RAG summary for user {}: {}", userId, summary == null ? "(empty)" : summary.substring(0, Math.min(80, summary.length())));
        return summary;
    }
}

