package manav.moodbackend.dto;

import lombok.Data;

@Data
public class DeviceRegisterRequest {
    private String firebaseToken;
    private String platform; // ANDROID or IOS
}

