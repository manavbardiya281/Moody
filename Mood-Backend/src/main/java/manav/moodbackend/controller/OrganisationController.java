package manav.moodbackend.controller;

import manav.moodbackend.entity.Organisation;
import manav.moodbackend.service.OrganisationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.Map;

@RestController
@RequestMapping("/api/organisation")
public class OrganisationController {
    private final OrganisationService organisationService;

    public OrganisationController(OrganisationService organisationService) {
        this.organisationService = organisationService;
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Organisation o) {
        Organisation saved = organisationService.createOrganisation(o);
        return ResponseEntity.created(URI.create("/api/organisation/" + saved.getId())).body(saved);
    }

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> dashboard(@RequestParam Long organisationId) {
        return ResponseEntity.ok(organisationService.dashboard(organisationId));
    }

    @PostMapping("/{orgId}/users")
    public ResponseEntity<?> addUserToOrganisation(@PathVariable("orgId") Long orgId,
                                                   @RequestBody Map<String, Object> body) {
        Long userId = ((Number) body.getOrDefault("userId", 0)).longValue();
        String role = (String) body.getOrDefault("role", "member");
        var saved = organisationService.addUserToOrganisation(orgId, userId, role);
        return ResponseEntity.ok(saved);
    }
}


