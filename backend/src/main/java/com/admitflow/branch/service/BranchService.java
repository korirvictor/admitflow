
package com.admitflow.branch.service;

import com.admitflow.branch.dto.BranchResponse;
import com.admitflow.branch.entity.Branch;
import com.admitflow.branch.repository.BranchRepository;
import com.admitflow.security.CurrentStaff;
import com.admitflow.security.StaffPrincipal;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class BranchService {

    private final BranchRepository branchRepository;
    private final CurrentStaff currentStaff;

    public BranchService(
            BranchRepository branchRepository,
            CurrentStaff currentStaff
    ) {
        this.branchRepository = branchRepository;
        this.currentStaff = currentStaff;
    }

    public List<BranchResponse> getBranchesForCurrentInstitution() {
        StaffPrincipal staff = currentStaff.get();

        return branchRepository
                .findAllByInstitutionInstitutionId(staff.institutionId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public BranchResponse getBranchForCurrentInstitution(Long branchId) {
        StaffPrincipal staff = currentStaff.get();

        Branch branch = branchRepository
                .findByBranchIdAndInstitutionInstitutionId(
                        branchId,
                        staff.institutionId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Branch not found."
                ));

        return toResponse(branch);
    }

    private BranchResponse toResponse(Branch branch) {
        return new BranchResponse(
                branch.getBranchId(),
                branch.getBranchCode(),
                branch.getBranchName(),
                branch.getIntake()
        );
    }
}
