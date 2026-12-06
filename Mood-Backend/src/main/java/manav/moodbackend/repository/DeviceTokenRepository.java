package manav.moodbackend.repository;

import manav.moodbackend.entity.DeviceToken;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DeviceTokenRepository extends JpaRepository<DeviceToken, Long> {
    List<DeviceToken> findByUserId(Long userId);
    DeviceToken findByFirebaseToken(String token);
}

