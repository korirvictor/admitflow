
package com.admitflow.user.repository;

import com.admitflow.user.entity.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AppUserRepository extends JpaRepository<AppUser, Long> {

    Optional<AppUser> findByEmailIgnoreCase(String email);

    Optional<AppUser> findByUserIdAndInstitutionInstitutionId(
            Long userId,
            Long institutionId
    );
}
