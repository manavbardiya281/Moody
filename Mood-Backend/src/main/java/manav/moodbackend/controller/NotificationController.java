package manav.moodbackend.controller;

import manav.moodbackend.dto.DeviceRegisterRequest;
import manav.moodbackend.entity.DeviceToken;
import manav.moodbackend.service.NotificationService;
import manav.moodbackend.repository.DeviceTokenRepository;
import manav.moodbackend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final DeviceTokenRepository deviceTokenRepository;
    private final NotificationService notificationService;
    private final UserService userService;

    public NotificationController(DeviceTokenRepository deviceTokenRepository, NotificationService notificationService, UserService userService) {
        this.deviceTokenRepository = deviceTokenRepository;
        this.notificationService = notificationService;
        this.userService = userService;
    }

    private Long currentUserId() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        var u = userService.findByEmail(username);
        return u != null ? u.getId() : null;
    }

    @PostMapping("/register-device")
    public ResponseEntity<?> registerDevice(@RequestBody DeviceRegisterRequest req) {
        Long userId = currentUserId();
        if (userId == null) return ResponseEntity.status(401).build();

        // upsert token
        DeviceToken existing = deviceTokenRepository.findByFirebaseToken(req.getFirebaseToken());
        if (existing != null) {
            existing.setUserId(userId);
            existing.setPlatform(req.getPlatform());
            deviceTokenRepository.save(existing);
            return ResponseEntity.ok(existing);
        }

        DeviceToken token = DeviceToken.builder()
                .userId(userId)
                .firebaseToken(req.getFirebaseToken())
                .platform(req.getPlatform())
                .build();
        deviceTokenRepository.save(token);
        return ResponseEntity.ok(token);
    }

}

