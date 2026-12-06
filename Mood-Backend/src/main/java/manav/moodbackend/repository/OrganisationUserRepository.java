package manav.moodbackend.repository;

import manav.moodbackend.entity.OrganisationUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrganisationUserRepository extends JpaRepository<OrganisationUser, Long> {
    List<OrganisationUser> findByOrganisationId(Long organisationId);
    long countByOrganisationId(Long organisationId);
}

