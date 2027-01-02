
package com.admitflow.security;

import org.springframework.security.authentication.AuthenticationCredentialsNotFoundException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
public class CurrentStaff {

    public StaffPrincipal get() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()) {
            throw new AuthenticationCredentialsNotFoundException(
                    "Authenticated institution staff identity is required."
            );
        }

        Object principal = authentication.getPrincipal();

        if (principal instanceof StaffUserDetails staffUserDetails) {
            return staffUserDetails.getStaffPrincipal();
        }

        // Retain support for existing tenant-isolation tests.
        if (principal instanceof StaffPrincipal staffPrincipal) {
            return staffPrincipal;
        }

        throw new AuthenticationCredentialsNotFoundException(
                "Authenticated institution staff identity is required."
        );
    }
}
