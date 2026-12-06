package manav.moodbackend.dto;

import lombok.Data;

import jakarta.validation.constraints.*;

@Data
public class RegisterRequest {

    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    private String email;

    private String phone;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    // Extended profile fields
    private String gender;

    @Min(value = 1, message = "Age must be a positive number")
    @Max(value = 120, message = "Age must be realistic")
    private Integer age;

    private String country;

    private String emergencyContact;

    private String guardianEmail;
}
