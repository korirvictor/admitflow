
package com.admitflow.security;

public record StaffPrincipal(
        Long userId,
        Long institutionId
) {

    public StaffPrincipal {
        if (userId == null || userId <= 0) {
            throw new IllegalArgumentException("A valid user ID is required.");
        }

        if (institutionId == null || institutionId <= 0) {
            throw new IllegalArgumentException(
                    "An institution staff member must belong to an institution."
            );
        }
    }
}
