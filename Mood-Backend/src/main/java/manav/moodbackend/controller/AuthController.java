package manav.moodbackend.controller;

import lombok.RequiredArgsConstructor;
import manav.moodbackend.dto.AuthRequest;
import manav.moodbackend.dto.AuthResponse;
import manav.moodbackend.dto.RegisterRequest;
import manav.moodbackend.dto.RefreshRequest;
import manav.moodbackend.dto.UserResponseDTO;
import manav.moodbackend.entity.User;
import manav.moodbackend.entity.RefreshToken;
import manav.moodbackend.security.JwtUtil;
import manav.moodbackend.service.RefreshTokenService;
import manav.moodbackend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Validated
public class AuthController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final RefreshTokenService refreshTokenService;

    private UserResponseDTO toUserResponseDTO(User user) {
        UserResponseDTO dto = new UserResponseDTO();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setPhone(user.getPhone());
        dto.setRole(user.getRole());
        dto.setGender(user.getGender());
        dto.setAge(user.getAge());
        dto.setCountry(user.getCountry());
        dto.setEmergencyContact(user.getEmergencyContact());
        dto.setGuardianEmail(user.getGuardianEmail());
        dto.setCreatedAt(user.getCreatedAt());
        dto.setUpdatedAt(user.getUpdatedAt());
        dto.setProfileImageUrl(user.getProfileImageUrl());
        dto.setIsVerified(user.getIsVerified());
        dto.setIsActive(user.getIsActive());
        return dto;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        if (userService.existsByEmail(request.getEmail())) {
            Map<String, Object> error = new LinkedHashMap<>();
            error.put("status", 400);
            error.put("error", "Email Already In Use");
            error.put("message", "An account with this email address already exists. Please login or use a different email.");
            return ResponseEntity.badRequest().body(error);
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .password(request.getPassword())
                .gender(request.getGender())
                .age(request.getAge())
                .country(request.getCountry())
                .emergencyContact(request.getEmergencyContact())
                .guardianEmail(request.getGuardianEmail())
                .role("ROLE_USER")
                .build();

        User saved = userService.save(user);
        var userDetails = userService.loadUserByUsername(saved.getEmail());
        String token = jwtUtil.generateToken(userDetails);
        RefreshToken refreshToken = refreshTokenService.createRefreshToken(saved);

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("token", token);
        response.put("refreshToken", refreshToken.getToken());
        response.put("user", toUserResponseDTO(saved));
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody AuthRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
            var userDetails = userService.loadUserByUsername(request.getEmail());
            String token = jwtUtil.generateToken(userDetails);
            User user = userService.findByEmail(request.getEmail());
            RefreshToken refreshToken = refreshTokenService.createRefreshToken(user);

            Map<String, Object> response = new LinkedHashMap<>();
            response.put("token", token);
            response.put("refreshToken", refreshToken.getToken());
            response.put("user", toUserResponseDTO(user));
            return ResponseEntity.ok(response);
        } catch (AuthenticationException ex) {
            throw new BadCredentialsException("Invalid email or password");
        }
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(@Valid @RequestBody RefreshRequest request) {
        String requestToken = request.getRefreshToken();
        var opt = refreshTokenService.findByToken(requestToken);
        if (opt.isEmpty()) {
            Map<String, Object> error = new LinkedHashMap<>();
            error.put("status", 400);
            error.put("error", "Invalid Token");
            error.put("message", "The refresh token provided is invalid or does not exist.");
            return ResponseEntity.badRequest().body(error);
        }
        RefreshToken stored = opt.get();
        if (stored.getRevoked() != null && stored.getRevoked()) {
            Map<String, Object> error = new LinkedHashMap<>();
            error.put("status", 401);
            error.put("error", "Token Revoked");
            error.put("message", "Your session has been revoked. Please login again.");
            return ResponseEntity.status(401).body(error);
        }
        if (refreshTokenService.isExpired(stored)) {
            Map<String, Object> error = new LinkedHashMap<>();
            error.put("status", 401);
            error.put("error", "Token Expired");
            error.put("message", "Your session has expired. Please login again.");
            return ResponseEntity.status(401).body(error);
        }
        User user = stored.getUser();
        var userDetails = userService.loadUserByUsername(user.getEmail());
        String newAccessToken = jwtUtil.generateToken(userDetails);
        refreshTokenService.revoke(stored);
        RefreshToken newRefresh = refreshTokenService.createRefreshToken(user);

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("token", newAccessToken);
        response.put("refreshToken", newRefresh.getToken());
        response.put("user", toUserResponseDTO(user));
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(@Valid @RequestBody RefreshRequest request) {
        String requestToken = request.getRefreshToken();
        var opt = refreshTokenService.findByToken(requestToken);
        if (opt.isEmpty()) {
            Map<String, Object> error = new LinkedHashMap<>();
            error.put("status", 400);
            error.put("error", "Invalid Token");
            error.put("message", "The refresh token provided is invalid.");
            return ResponseEntity.badRequest().body(error);
        }
        refreshTokenService.revoke(opt.get());
        return ResponseEntity.ok(Map.of("message", "Logged out successfully."));
    }
}
