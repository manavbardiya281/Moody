package manav.moodbackend.service;

import manav.moodbackend.entity.DeviceToken;
import manav.moodbackend.entity.Notification;
import manav.moodbackend.repository.DeviceTokenRepository;
import manav.moodbackend.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationService {

    private final DeviceTokenRepository deviceTokenRepository;
    private final NotificationRepository notificationRepository;
    private final FirebaseService firebaseService;

    public NotificationService(DeviceTokenRepository deviceTokenRepository,
                               NotificationRepository notificationRepository,
                               FirebaseService firebaseService) {
        this.deviceTokenRepository = deviceTokenRepository;
        this.notificationRepository = notificationRepository;
        this.firebaseService = firebaseService;
    }

    public Notification saveNotification(Notification n) {
        return notificationRepository.save(n);
    }

    public void notifyUser(Long userId, String title, String message, String type) {
        Notification n = Notification.builder()
                .userId(userId)
                .title(title)
                .message(message)
                .type(type)
                .build();
        notificationRepository.save(n);

        List<DeviceToken> tokens = deviceTokenRepository.findByUserId(userId);
        List<String> firebaseTokens = tokens.stream().map(DeviceToken::getFirebaseToken).collect(Collectors.toList());
        if (!firebaseTokens.isEmpty()) {
            firebaseService.sendNotification(firebaseTokens, title, message);
        }
    }
}

