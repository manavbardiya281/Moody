package manav.moodbackend.controller;

import manav.moodbackend.dto.GoalRequestDTO;
import manav.moodbackend.dto.GoalResponseDTO;
import manav.moodbackend.entity.Goal;
import manav.moodbackend.service.GoalService;
import manav.moodbackend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/goals")
public class GoalController {

    private final GoalService goalService;
    private final UserService userService;

    public GoalController(GoalService goalService, UserService userService) {
        this.goalService = goalService;
        this.userService = userService;
    }

    private Long currentUserId() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        var u = userService.findByEmail(username);
        return u != null ? u.getId() : null;
    }

    @PostMapping
    public ResponseEntity<GoalResponseDTO> create(@RequestBody GoalRequestDTO req) {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        Goal g = Goal.builder().userId(userId).goal(req.getGoal()).target(req.getTarget()).build();
        Goal saved = goalService.createGoal(g);
        GoalResponseDTO dto = GoalResponseDTO.builder()
                .id(saved.getId())
                .goal(saved.getGoal())
                .target(saved.getTarget())
                .progress(saved.getProgress())
                .status(saved.getStatus())
                .createdAt(saved.getCreatedAt())
                .build();
        return ResponseEntity.ok(dto);
    }

    @GetMapping
    public ResponseEntity<List<GoalResponseDTO>> list() {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();
        List<Goal> goals = goalService.listGoals(userId);
        List<GoalResponseDTO> list = goals.stream().map(g -> GoalResponseDTO.builder()
                .id(g.getId())
                .goal(g.getGoal())
                .target(g.getTarget())
                .progress(g.getProgress())
                .status(g.getStatus())
                .createdAt(g.getCreatedAt())
                .build()).collect(Collectors.toList());
        return ResponseEntity.ok(list);
    }
}


