package manav.moodbackend.controller;

import manav.moodbackend.entity.DoctorNote;
import manav.moodbackend.entity.User;
import manav.moodbackend.service.DoctorService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctor")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    @GetMapping("/patients")
    @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
    public ResponseEntity<List<User>> patients() {
        // In a full implementation, this would return only patients who granted consent.
        return ResponseEntity.ok(doctorService.listPatients());
    }

    @GetMapping("/patient/{id}")
    @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
    public ResponseEntity<?> patientDetails(@PathVariable Long id) {
        var details = doctorService.getPatientDetails(id);
        if (details == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(details);
    }

    @PostMapping("/notes")
    @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
    public ResponseEntity<DoctorNote> addNote(@RequestBody DoctorNote note) {
        DoctorNote saved = doctorService.addNote(note);
        return ResponseEntity.ok(saved);
    }
}

