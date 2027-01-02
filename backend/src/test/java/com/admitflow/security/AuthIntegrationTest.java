
package com.admitflow.security;

import com.admitflow.TestcontainersConfiguration;
import com.admitflow.branch.repository.BranchRepository;
import com.admitflow.institution.entity.Institution;
import com.admitflow.institution.repository.InstitutionRepository;
import com.admitflow.role.entity.Role;
import com.admitflow.role.repository.RoleRepository;
import com.admitflow.user.entity.AppUser;
import com.admitflow.user.entity.UserRole;
import com.admitflow.user.repository.AppUserRepository;
import com.admitflow.user.repository.UserRoleRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestcontainersConfiguration.class)
class AuthIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private InstitutionRepository institutionRepository;

    @Autowired
    private AppUserRepository appUserRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UserRoleRepository userRoleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private BranchRepository branchRepository;

    private AppUser staffUser;

    @BeforeEach
    void setUp() {
        userRoleRepository.deleteAll();
        appUserRepository.deleteAll();
        branchRepository.deleteAll();
        roleRepository.deleteAll();
        institutionRepository.deleteAll();

        Institution institution = institutionRepository.saveAndFlush(
                new Institution("Test Institution", "AUTH-TEST")
        );

        staffUser = appUserRepository.saveAndFlush(
                new AppUser(
                        institution,
                        "staff@example.com",
                        "0712345678",
                        passwordEncoder.encode("test-password")
                )
        );

        Role role = roleRepository.saveAndFlush(
                new Role("STAFF")
        );

        userRoleRepository.saveAndFlush(
                new UserRole(staffUser, role, institution)
        );
    }

    @Test
    void staffCanLoginAndRetrieveTheirIdentity() throws Exception {
        MvcResult csrfResult = mockMvc.perform(get("/api/auth/csrf"))
                .andExpect(status().isOk())
                .andReturn();

        jakarta.servlet.http.Cookie csrfCookie =
                csrfResult.getResponse().getCookie("XSRF-TOKEN");

        org.junit.jupiter.api.Assertions.assertNotNull(csrfCookie);

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .cookie(csrfCookie)
                        .header("X-XSRF-TOKEN", csrfCookie.getValue())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                    "email": "staff@example.com",
                                    "password": "test-password"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.userId").value(staffUser.getUserId()))
                .andExpect(jsonPath("$.email").value("staff@example.com"))
                .andExpect(jsonPath("$.roles[0]").value("STAFF"))
                .andReturn();

        MockHttpSession session =
                (MockHttpSession) loginResult.getRequest().getSession(false);

        org.junit.jupiter.api.Assertions.assertNotNull(session);

        mockMvc.perform(get("/api/auth/me")
                        .session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.userId").value(staffUser.getUserId()))
                .andExpect(jsonPath("$.email").value("staff@example.com"));
    }

    @Test
    void loginRejectsIncorrectPassword() throws Exception {
        MvcResult csrfResult = mockMvc.perform(get("/api/auth/csrf"))
                .andExpect(status().isOk())
                .andReturn();

        jakarta.servlet.http.Cookie csrfCookie =
                csrfResult.getResponse().getCookie("XSRF-TOKEN");

        mockMvc.perform(post("/api/auth/login")
                        .cookie(csrfCookie)
                        .header("X-XSRF-TOKEN", csrfCookie.getValue())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                    "email": "staff@example.com",
                                    "password": "wrong-password"
                                }
                                """))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void unauthenticatedUserCannotAccessProtectedEndpoint() throws Exception {
        mockMvc.perform(get("/api/branches"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void staffCanLogoutSuccessfully() throws Exception {
        MvcResult csrfResult = mockMvc.perform(get("/api/auth/csrf"))
                .andExpect(status().isOk())
                .andReturn();

        jakarta.servlet.http.Cookie csrfCookie =
                csrfResult.getResponse().getCookie("XSRF-TOKEN");

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .cookie(csrfCookie)
                        .header("X-XSRF-TOKEN", csrfCookie.getValue())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                    "email": "staff@example.com",
                                    "password": "test-password"
                                }
                                """))
                .andExpect(status().isOk())
                .andReturn();

        MockHttpSession session =
                (MockHttpSession) loginResult.getRequest().getSession(false);

        org.junit.jupiter.api.Assertions.assertNotNull(session);

        MvcResult logoutCsrfResult = mockMvc.perform(get("/api/auth/csrf")
                        .session(session))
                .andExpect(status().isOk())
                .andReturn();

        jakarta.servlet.http.Cookie logoutCsrfCookie =
                logoutCsrfResult.getResponse().getCookie("XSRF-TOKEN");

        org.junit.jupiter.api.Assertions.assertNotNull(logoutCsrfCookie);

        mockMvc.perform(post("/api/auth/logout")
                        .session(session)
                        .cookie(logoutCsrfCookie)
                        .header("X-XSRF-TOKEN", logoutCsrfCookie.getValue()))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/auth/me")
                        .session(session))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void logoutRejectsRequestWithoutCsrfToken() throws Exception {
        MvcResult csrfResult = mockMvc.perform(get("/api/auth/csrf"))
                .andExpect(status().isOk())
                .andReturn();

        jakarta.servlet.http.Cookie csrfCookie =
                csrfResult.getResponse().getCookie("XSRF-TOKEN");

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .cookie(csrfCookie)
                        .header("X-XSRF-TOKEN", csrfCookie.getValue())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                    "email": "staff@example.com",
                                    "password": "test-password"
                                }
                                """))
                .andExpect(status().isOk())
                .andReturn();

        MockHttpSession session =
                (MockHttpSession) loginResult.getRequest().getSession(false);

        org.junit.jupiter.api.Assertions.assertNotNull(session);

        mockMvc.perform(post("/api/auth/logout")
                        .session(session))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/auth/me")
                        .session(session))
                .andExpect(status().isOk());
    }
}
