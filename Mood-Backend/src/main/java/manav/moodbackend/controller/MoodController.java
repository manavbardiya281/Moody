package manav.moodbackend.controller;

import lombok.RequiredArgsConstructor;
import manav.moodbackend.dto.MoodDTO;
import manav.moodbackend.service.MoodService;
import manav.moodbackend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/moods")
@RequiredArgsConstructor
public class MoodController {

    private final MoodService moodService;
    private final UserService userService;

    private Long currentUserId() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        var u = userService.findByEmail(username);
        return u != null ? u.getId() : null;
    }

    @PostMapping
    public ResponseEntity<?> saveMood(@RequestBody MoodDTO dto) {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).body("Unauthorized");
        MoodDTO saved = moodService.saveMood(userId, dto);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/today")
    public ResponseEntity<?> getTodayMood() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).body("Unauthorized");
        MoodDTO today = moodService.getTodayMood(userId);
        return ResponseEntity.ok(today);
    }

    @GetMapping("/history")
    public ResponseEntity<List<MoodDTO>> getMoodHistory() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        List<MoodDTO> history = moodService.getMoodHistory(userId);
        return ResponseEntity.ok(history);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMood(@PathVariable Long id) {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).body("Unauthorized");
        boolean deleted = moodService.deleteMood(id, userId);
        if (deleted) {
            return ResponseEntity.ok().body("Deleted successfully");
        }
        return ResponseEntity.notFound().build();
    }
}
