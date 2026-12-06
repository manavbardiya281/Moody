package manav.moodbackend.dto;

import lombok.Data;

import java.time.Instant;

@Data
public class UserResponseDTO {
    private Long id;
    private String name;
    private String email;
    private String phone;
    private String role;
    private String gender;
    private Integer age;
    private String country;
    private String emergencyContact;
    private String guardianEmail;
    private Instant createdAt;
    private Instant updatedAt;
    private String profileImageUrl;
    private Boolean isVerified;
    private Boolean isActive;
}
