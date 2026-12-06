package manav.moodbackend.controller;

import lombok.RequiredArgsConstructor;
import manav.moodbackend.dto.UpdateProfileDTO;
import manav.moodbackend.dto.UserResponseDTO;
import manav.moodbackend.entity.User;
import manav.moodbackend.service.FileStorageService;
import manav.moodbackend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.Valid;
import java.io.IOException;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@Validated
public class UserController {

    private final UserService userService;
    private final FileStorageService fileStorageService;

    private String currentUserEmail() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return auth == null ? null : auth.getName();
    }

    private UserResponseDTO toDTO(User user) {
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

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile() {
        String email = currentUserEmail();
        if (email == null) {
            return ResponseEntity.status(401).body(Map.of(
                    "status", 401, "error", "Unauthorized",
                    "message", "You must be logged in to access this resource."
            ));
        }
        User user = userService.findByEmail(email);
        if (user == null) {
            return ResponseEntity.status(404).body(Map.of(
                    "status", 404, "error", "Not Found",
                    "message", "User profile not found."
            ));
        }
        return ResponseEntity.ok(toDTO(user));
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@Valid @RequestBody UpdateProfileDTO request) {
        String email = currentUserEmail();
        if (email == null) {
            return ResponseEntity.status(401).body(Map.of(
                    "status", 401, "error", "Unauthorized",
                    "message", "You must be logged in to update your profile."
            ));
        }
        User user = userService.findByEmail(email);
        if (user == null) {
            return ResponseEntity.status(404).body(Map.of(
                    "status", 404, "error", "Not Found",
                    "message", "User profile not found."
            ));
        }

        // If email changed, ensure uniqueness
        if (!user.getEmail().equals(request.getEmail())) {
            if (userService.existsByEmail(request.getEmail())) {
                Map<String, Object> error = new LinkedHashMap<>();
                error.put("status", 400);
                error.put("error", "Email Already In Use");
                error.put("message", "An account with this email address already exists.");
                return ResponseEntity.badRequest().body(error);
            }
            user.setEmail(request.getEmail());
        }

        user.setName(request.getName());
        user.setPhone(request.getPhone());
        if (request.getGender() != null) user.setGender(request.getGender());
        if (request.getAge() != null) user.setAge(request.getAge());
        if (request.getCountry() != null) user.setCountry(request.getCountry());
        if (request.getEmergencyContact() != null) user.setEmergencyContact(request.getEmergencyContact());
        if (request.getGuardianEmail() != null) user.setGuardianEmail(request.getGuardianEmail());

        User saved = userService.save(user);
        return ResponseEntity.ok(toDTO(saved));
    }

    @PostMapping("/profile/image")
    public ResponseEntity<?> uploadProfileImage(@RequestParam("file") MultipartFile file) {
        String email = currentUserEmail();
        if (email == null) {
            return ResponseEntity.status(401).body(Map.of(
                    "status", 401, "error", "Unauthorized",
                    "message", "You must be logged in to upload a profile image."
            ));
        }
        User user = userService.findByEmail(email);
        if (user == null) {
            return ResponseEntity.status(404).body(Map.of(
                    "status", 404, "error", "Not Found",
                    "message", "User profile not found."
            ));
        }
        try {
            String publicPath = fileStorageService.storeProfileImage(file);
            user.setProfileImageUrl(publicPath);
            userService.save(user);
            return ResponseEntity.ok(Map.of("profileImageUrl", publicPath));
        } catch (IOException ex) {
            return ResponseEntity.status(500).body(Map.of(
                    "status", 500, "error", "Upload Failed",
                    "message", "Failed to store the image file: " + ex.getMessage()
            ));
        }
    }
}
