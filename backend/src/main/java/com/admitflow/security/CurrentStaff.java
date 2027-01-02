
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

        if (authentication == null
                || !authentication.isAuthenticated()
                || !(authentication.getPrincipal() instanceof StaffPrincipal staffPrincipal)) {
            throw new AuthenticationCredentialsNotFoundException(
                    "Authenticated institution staff identity is required."
            );
        }

        return staffPrincipal;
    }
}
