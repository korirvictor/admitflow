
package com.admitflow.security;

import com.admitflow.user.entity.AppUser;
import com.admitflow.user.entity.UserRole;
import com.admitflow.user.repository.AppUserRepository;
import com.admitflow.user.repository.UserRoleRepository;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StaffUserDetailsService implements UserDetailsService {

    private final AppUserRepository appUserRepository;
    private final UserRoleRepository userRoleRepository;

    public StaffUserDetailsService(
            AppUserRepository appUserRepository,
            UserRoleRepository userRoleRepository
    ) {
        this.appUserRepository = appUserRepository;
        this.userRoleRepository = userRoleRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        AppUser appUser = appUserRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "Invalid email or password."
                ));

        if (!"ACTIVE".equals(appUser.getStatus())
                || appUser.getInstitution() == null) {
            throw new UsernameNotFoundException(
                    "Invalid email or password."
            );
        }

        Long institutionId =
                appUser.getInstitution().getInstitutionId();

        List<UserRole> assignments =
                userRoleRepository
                        .findAllByUserUserIdAndInstitutionInstitutionId(
                                appUser.getUserId(),
                                institutionId
                        );

        List<String> roleNames = assignments.stream()
                .map(userRole -> userRole.getRole().getRoleName())
                .distinct()
                .toList();

        List<SimpleGrantedAuthority> authorities = roleNames.stream()
                .map(roleName -> new SimpleGrantedAuthority(
                        roleName.startsWith("ROLE_")
                                ? roleName
                                : "ROLE_" + roleName
                ))
                .toList();

        StaffPrincipal principal = new StaffPrincipal(
                appUser.getUserId(),
                institutionId,
                appUser.getEmail(),
                roleNames
        );

        return new StaffUserDetails(
                principal,
                appUser.getPasswordHash(),
                authorities
        );
    }
}
