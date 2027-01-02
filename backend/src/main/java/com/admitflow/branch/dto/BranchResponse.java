
package com.admitflow.branch.dto;

public record BranchResponse(
        Long branchId,
        String branchCode,
        String branchName,
        Integer intake
) {
}
