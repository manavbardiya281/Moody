package manav.moodbackend.controller;

import manav.moodbackend.service.UserService;
import manav.moodbackend.service.VoiceService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/ai/voice")
public class VoiceController {

    private final VoiceService voiceService;
    private final UserService userService;

    public VoiceController(VoiceService voiceService, UserService userService) {
        this.voiceService = voiceService;
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<?> processVoice(@RequestParam(value = "text", required = false) String text,
                                          @RequestPart(value = "file", required = false) MultipartFile file) {
        // For now, accept plain text or an audio file; audio processing is a stub
        if (text != null && !text.isBlank()) {
            String resp = voiceService.processVoiceCommand(text);
            return ResponseEntity.ok(java.util.Map.of("response", resp));
        }

        if (file != null && !file.isEmpty()) {
            // TODO: integrate STT; currently return placeholder
            String resp = voiceService.processVoiceCommand("[audio uploaded: " + file.getOriginalFilename() + "]");
            return ResponseEntity.ok(java.util.Map.of("response", resp));
        }

        return ResponseEntity.badRequest().body(java.util.Map.of("error", "No text or audio provided"));
    }
}

