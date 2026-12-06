package manav.moodbackend.service;

import manav.moodbackend.entity.AuditLog;
import manav.moodbackend.repository.AuditLogRepository;
import org.springframework.stereotype.Service;

@Service
public class AuditService {

    private final AuditLogRepository auditLogRepository;

    public AuditService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    public AuditLog log(Long userId, String action, String ip, String device) {
        AuditLog a = AuditLog.builder().userId(userId).action(action).ipAddress(ip).device(device).build();
        return auditLogRepository.save(a);
    }
}

