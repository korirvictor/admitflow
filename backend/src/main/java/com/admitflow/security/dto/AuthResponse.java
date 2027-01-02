
package com.admitflow.security.dto;

import java.util.List;

public record AuthResponse(
        Long userId,
        String email,
        Long institutionId,
        List<String> roles
) {
    public AuthResponse {
        roles = List.copyOf(roles);
    }
}
