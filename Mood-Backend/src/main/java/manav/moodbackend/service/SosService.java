package manav.moodbackend.service;

import manav.moodbackend.entity.EmergencyContact;
import manav.moodbackend.entity.SosHistory;
import manav.moodbackend.repository.EmergencyContactRepository;
import manav.moodbackend.repository.SosHistoryRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SosService {

    private static final Logger log = LoggerFactory.getLogger(SosService.class);

    private final SosHistoryRepository sosHistoryRepository;
    private final EmergencyContactRepository emergencyContactRepository;
    private final NotificationService notificationService;

    public SosService(SosHistoryRepository sosHistoryRepository, EmergencyContactRepository emergencyContactRepository, NotificationService notificationService) {
        this.sosHistoryRepository = sosHistoryRepository;
        this.emergencyContactRepository = emergencyContactRepository;
        this.notificationService = notificationService;
    }

    public SosHistory triggerSos(Long userId, Double lat, Double lon) {
        SosHistory h = SosHistory.builder()
                .userId(userId)
                .latitude(lat)
                .longitude(lon)
                .status("TRIGGERED")
                .build();
        SosHistory saved = sosHistoryRepository.save(h);

        // notify emergency contacts via NotificationService (and Firebase)
        List<EmergencyContact> contacts = emergencyContactRepository.findByUserIdOrderByPriorityDesc(userId);
        for (EmergencyContact c : contacts) {
            String title = "SOS Alert";
            String msg = String.format("%s triggered an SOS at lat=%s lon=%s. Contact: %s", userId, lat, lon, c.getPhone());
            notificationService.notifyUser(c.getUserId() != null ? c.getUserId() : userId, title, msg, "SOS_ALERT");
        }

        log.info("SOS triggered for user {} at {},{}", userId, lat, lon);
        return saved;
    }

    public List<SosHistory> getHistory(Long userId) {
        return sosHistoryRepository.findByUserIdOrderByTriggeredAtDesc(userId);
    }
}

