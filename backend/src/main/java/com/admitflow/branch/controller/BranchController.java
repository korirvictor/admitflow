
package com.admitflow.branch.controller;

import com.admitflow.branch.dto.BranchResponse;
import com.admitflow.branch.service.BranchService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/branches")
public class BranchController {

    private final BranchService branchService;

    public BranchController(BranchService branchService) {
        this.branchService = branchService;
    }

    @GetMapping
    public List<BranchResponse> getBranches() {
        return branchService.getBranchesForCurrentInstitution();
    }

    @GetMapping("/{branchId}")
    public BranchResponse getBranch(@PathVariable Long branchId) {
        return branchService.getBranchForCurrentInstitution(branchId);
    }
}
