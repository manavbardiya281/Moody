package manav.moodbackend.controller;

import lombok.RequiredArgsConstructor;
import manav.moodbackend.dto.JournalDTO;
import manav.moodbackend.service.JournalService;
import manav.moodbackend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/journals")
@RequiredArgsConstructor
public class JournalController {

    private final JournalService journalService;
    private final UserService userService;

    private Long currentUserId() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        var u = userService.findByEmail(username);
        return u != null ? u.getId() : null;
    }

    @PostMapping
    public ResponseEntity<?> createJournal(@RequestBody JournalDTO dto) {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).body("Unauthorized");
        JournalDTO created = journalService.createJournal(userId, dto);
        return ResponseEntity.ok(created);
    }

    @GetMapping
    public ResponseEntity<List<JournalDTO>> getJournals() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        List<JournalDTO> journals = journalService.getJournals(userId);
        return ResponseEntity.ok(journals);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getJournalById(@PathVariable Long id) {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).body("Unauthorized");
        JournalDTO journal = journalService.getJournalById(id, userId);
        if (journal == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(journal);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateJournal(@PathVariable Long id, @RequestBody JournalDTO dto) {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).body("Unauthorized");
        JournalDTO updated = journalService.updateJournal(id, userId, dto);
        if (updated == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteJournal(@PathVariable Long id) {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).body("Unauthorized");
        boolean deleted = journalService.deleteJournal(id, userId);
        if (deleted) {
            return ResponseEntity.ok().body("Deleted successfully");
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/search")
    public ResponseEntity<List<JournalDTO>> searchJournals(
            @RequestParam(value = "q", required = false) String query,
            @RequestParam(value = "mood", required = false) String mood) {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        List<JournalDTO> results = journalService.searchJournals(userId, query, mood);
        return ResponseEntity.ok(results);
    }
}
