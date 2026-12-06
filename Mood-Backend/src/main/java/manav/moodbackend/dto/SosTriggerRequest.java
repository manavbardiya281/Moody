package manav.moodbackend.dto;

import lombok.Data;

@Data
public class SosTriggerRequest {
    private Double latitude;
    private Double longitude;
    private String note;
}

