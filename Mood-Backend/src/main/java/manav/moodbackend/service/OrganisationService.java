package manav.moodbackend.service;

import manav.moodbackend.entity.Organisation;
import manav.moodbackend.entity.OrganisationUser;
import manav.moodbackend.repository.DepartmentRepository;
import manav.moodbackend.repository.OrganisationRepository;
import manav.moodbackend.repository.OrganisationUserRepository;
import manav.moodbackend.repository.TeamRepository;
import manav.moodbackend.repository.AiRouterLogRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class OrganisationService {
    private final OrganisationRepository organisationRepository;
    private final OrganisationUserRepository organisationUserRepository;
    private final DepartmentRepository departmentRepository;
    private final TeamRepository teamRepository;
    private final AiRouterLogRepository aiRouterLogRepository;

    public OrganisationService(OrganisationRepository organisationRepository,
                               OrganisationUserRepository organisationUserRepository,
                               DepartmentRepository departmentRepository,
                               TeamRepository teamRepository,
                               AiRouterLogRepository aiRouterLogRepository) {
        this.organisationRepository = organisationRepository;
        this.organisationUserRepository = organisationUserRepository;
        this.departmentRepository = departmentRepository;
        this.teamRepository = teamRepository;
        this.aiRouterLogRepository = aiRouterLogRepository;
    }

    public Organisation createOrganisation(Organisation o) {
        return organisationRepository.save(o);
    }

    public Map<String, Object> dashboard(Long organisationId) {
        Map<String, Object> out = new HashMap<>();
        long userCount = organisationUserRepository.countByOrganisationId(organisationId);
        long deptCount = departmentRepository.countByOrganisationId(organisationId);

        // count teams by aggregating departments
        List var_depts = departmentRepository.findByOrganisationId(organisationId);
        long teamCount = 0;
        for (Object d : var_depts) {
            try {
                Long deptId = (Long) d.getClass().getMethod("getId").invoke(d);
                teamCount += teamRepository.countByDepartmentId(deptId);
            } catch (Exception ex) {
                // ignore
            }
        }

        out.put("organisationId", organisationId);
        out.put("users", userCount);
        out.put("departments", deptCount);
        out.put("teams", teamCount);

        // AI requests count for organisation (sum logs for users)
        var members = organisationUserRepository.findByOrganisationId(organisationId);
        java.util.List<Long> userIds = new java.util.ArrayList<>();
        for (OrganisationUser ou : members) userIds.add(ou.getUserId());
        long aiRequests = 0L;
        if (!userIds.isEmpty()) aiRequests = aiRouterLogRepository.countByUserIdIn(userIds);
        out.put("aiRequests", aiRequests);
        return out;
    }

    public OrganisationUser addUserToOrganisation(Long organisationId, Long userId, String role) {
        OrganisationUser ou = OrganisationUser.builder()
                .organisationId(organisationId)
                .userId(userId)
                .role(role)
                .build();
        return organisationUserRepository.save(ou);
    }
}




