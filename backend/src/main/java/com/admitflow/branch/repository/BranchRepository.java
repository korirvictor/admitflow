package com.admitflow.branch.repository;

import com.admitflow.branch.entity.Branch;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BranchRepository extends JpaRepository<Branch, Long> {

    Optional<Branch> findByBranchIdAndInstitutionInstitutionId(
            Long branchId,
            Long institutionId
    );

    List<Branch> findAllByInstitutionInstitutionId(Long institutionId);
}
