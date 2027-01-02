
package com.admitflow.branch;

import com.admitflow.TestcontainersConfiguration;
import com.admitflow.branch.entity.Branch;
import com.admitflow.branch.repository.BranchRepository;
import com.admitflow.institution.entity.Institution;
import com.admitflow.institution.repository.InstitutionRepository;
import com.admitflow.security.StaffPrincipal;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.RequestPostProcessor;

import java.util.List;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.authentication;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestcontainersConfiguration.class)
class BranchTenantIsolationIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private InstitutionRepository institutionRepository;

    @Autowired
    private BranchRepository branchRepository;

    private Institution institutionA;
    private Institution institutionB;
    private Branch branchA;
    private Branch branchB;

    @BeforeEach
    void setUp() {
        branchRepository.deleteAll();
        institutionRepository.deleteAll();

        institutionA = institutionRepository.saveAndFlush(
                new Institution("Institution A", "TEST-A")
        );

        institutionB = institutionRepository.saveAndFlush(
                new Institution("Institution B", "TEST-B")
        );

        branchA = branchRepository.saveAndFlush(
                new Branch(institutionA, "A-CS", "Computer Science", 100)
        );

        branchB = branchRepository.saveAndFlush(
                new Branch(institutionB, "B-IT", "Information Technology", 80)
        );
    }

    @Test
    void staffCanOnlySeeBranchesBelongingToTheirInstitution()
            throws Exception {

        mockMvc.perform(get("/api/branches")
                        .with(authenticatedStaff(institutionA.getInstitutionId())))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].branchCode").value("A-CS"));
    }

    @Test
    void staffCanRetrieveTheirOwnInstitutionBranch()
            throws Exception {

        mockMvc.perform(get("/api/branches/{branchId}", branchA.getBranchId())
                        .with(authenticatedStaff(institutionA.getInstitutionId())))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.branchCode").value("A-CS"));
    }

    @Test
    void staffCannotRetrieveAnotherInstitutionsBranch()
            throws Exception {

        mockMvc.perform(get("/api/branches/{branchId}", branchB.getBranchId())
                        .with(authenticatedStaff(institutionA.getInstitutionId())))
                .andExpect(status().isNotFound());
    }

    private RequestPostProcessor authenticatedStaff(Long institutionId) {
        StaffPrincipal principal = new StaffPrincipal(
        100L,
        institutionId,
        "staff@example.com",
        List.of("ROLE_STAFF")
);
        UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(
                        principal,
                        null,
                        List.of(new SimpleGrantedAuthority("ROLE_STAFF"))
                );

        return authentication(authentication);
    }
}
