package manav.moodbackend.service;

import manav.moodbackend.entity.AiCache;
import manav.moodbackend.repository.AiCacheRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Optional;

@Service
public class AiCacheService {
    private final AiCacheRepository repo;

    public AiCacheService(AiCacheRepository repo) {
        this.repo = repo;
    }

    public Optional<AiCache> get(String promptHash) {
        Optional<AiCache> c = repo.findByPromptHash(promptHash);
        if (c.isPresent()) {
            AiCache ac = c.get();
            if (ac.getExpiresAt() == null || ac.getExpiresAt().isAfter(Instant.now())) {
                return Optional.of(ac);
            }
        }
        return Optional.empty();
    }

    public AiCache put(String promptHash, String response, Instant expiresAt) {
        AiCache c = new AiCache();
        c.setPromptHash(promptHash);
        c.setResponse(response);
        c.setExpiresAt(expiresAt);
        return repo.save(c);
    }
}

