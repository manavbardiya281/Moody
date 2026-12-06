package manav.moodbackend.service;

import manav.moodbackend.entity.AiMemory;
import manav.moodbackend.repository.AiMemoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AiMemoryService {
    private final AiMemoryRepository repo;

    public AiMemoryService(AiMemoryRepository repo) {
        this.repo = repo;
    }

    public AiMemory save(AiMemory m) {
        return repo.save(m);
    }

    public List<AiMemory> findByUser(Long userId) {
        return repo.findByUserIdOrderByCreatedAtDesc(userId);
    }
}

