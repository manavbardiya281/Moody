package manav.moodbackend.service;

import lombok.RequiredArgsConstructor;
import manav.moodbackend.entity.RefreshToken;
import manav.moodbackend.entity.User;
import manav.moodbackend.repository.RefreshTokenRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RefreshTokenService {

    private final RefreshTokenRepository refreshTokenRepository;

    @Value("${jwt.refresh-expiration-ms}")
    private Long refreshExpirationMs;

    public RefreshToken createRefreshToken(User user) {
        String token = UUID.randomUUID().toString();
        Instant expiry = Instant.now().plusMillis(refreshExpirationMs);
        RefreshToken rt = RefreshToken.builder()
                .token(token)
                .user(user)
                .expiryDate(expiry)
                .revoked(false)
                .build();
        return refreshTokenRepository.save(rt);
    }

    public Optional<RefreshToken> findByToken(String token) {
        return refreshTokenRepository.findByToken(token);
    }

    public void deleteByUser(User user) {
        refreshTokenRepository.deleteByUser(user);
    }

    public boolean isExpired(RefreshToken rt) {
        return rt.getExpiryDate().isBefore(Instant.now());
    }

    public RefreshToken revoke(RefreshToken rt) {
        rt.setRevoked(true);
        return refreshTokenRepository.save(rt);
    }
}

