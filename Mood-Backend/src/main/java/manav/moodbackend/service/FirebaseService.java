package manav.moodbackend.service;

import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.messaging.BatchResponse;
import com.google.firebase.messaging.FirebaseMessaging;
import com.google.firebase.messaging.FirebaseMessagingException;
import com.google.firebase.messaging.Message;
import com.google.firebase.messaging.MulticastMessage;
import com.google.auth.oauth2.GoogleCredentials;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.io.FileInputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

@Service
public class FirebaseService {
    private static final Logger log = LoggerFactory.getLogger(FirebaseService.class);

    private volatile boolean initialized = false;

    public FirebaseService() {
        try {
            String svc = System.getenv().getOrDefault("FIREBASE_SERVICE_ACCOUNT", "");
            if (svc == null || svc.isBlank()) {
                svc = java.util.Optional.ofNullable(System.getProperty("firebase.service.account")).orElse("");
            }
            if (svc != null && !svc.isBlank()) {
                InputStream is = new FileInputStream(svc);
                FirebaseOptions options = FirebaseOptions.builder()
                        .setCredentials(GoogleCredentials.fromStream(is))
                        .build();
                if (FirebaseApp.getApps().isEmpty()) {
                    FirebaseApp.initializeApp(options);
                    initialized = true;
                    log.info("Firebase initialized from service account: {}", svc);
                }
            } else {
                log.info("Firebase service account not configured; FirebaseService will be disabled");
            }
        } catch (Exception ex) {
            log.warn("Failed to initialize Firebase: {}", ex.getMessage());
        }
    }

    // Send notification to a list of device tokens using FCM.
    public void sendNotification(List<String> firebaseTokens, String title, String body) {
        if (!initialized) {
            log.info("Firebase not initialized; skipping sending notifications. Tokens: {}", firebaseTokens == null ? 0 : firebaseTokens.size());
            return;
        }

        if (firebaseTokens == null || firebaseTokens.isEmpty()) return;

        try {
            // FCM supports up to 500 tokens per batch
            final int BATCH = 500;
            List<String> tokens = new ArrayList<>(firebaseTokens);
            for (int i = 0; i < tokens.size(); i += BATCH) {
                int end = Math.min(tokens.size(), i + BATCH);
                List<String> batch = tokens.subList(i, end);

                MulticastMessage msg = MulticastMessage.builder()
                        .putData("title", title)
                        .putData("body", body)
                        .addAllTokens(batch)
                        .build();

                BatchResponse response = FirebaseMessaging.getInstance().sendMulticast(msg);
                log.info("Sent FCM multicast: success={}, failure={}", response.getSuccessCount(), response.getFailureCount());
            }
        } catch (FirebaseMessagingException ex) {
            log.warn("FirebaseMessagingException while sending notifications: {}", ex.getMessage());
        } catch (Exception ex) {
            log.error("Unexpected error sending FCM messages: {}", ex.getMessage());
        }
    }
}



