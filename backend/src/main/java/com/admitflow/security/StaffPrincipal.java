
package com.admitflow.security;

import java.util.List;

public record StaffPrincipal(
        Long userId,
        Long institutionId,
        String email,
        List<String> roles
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

        if (email == null || email.isBlank()) {
            throw new IllegalArgumentException("Email is required.");
        }

        roles = List.copyOf(roles);
    }
}
