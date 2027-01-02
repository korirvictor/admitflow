
package com.admitflow.user.repository;

import com.admitflow.user.entity.UserRole;
import com.admitflow.user.entity.UserRoleId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserRoleRepository extends JpaRepository<UserRole, UserRoleId> {

    List<UserRole> findAllByInstitutionInstitutionId(Long institutionId);

    List<UserRole> findAllByUserUserIdAndInstitutionInstitutionId(
            Long userId,
            Long institutionId
    );
}
