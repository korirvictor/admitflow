package com.admitflow.branch.entity;

import com.admitflow.institution.entity.Institution;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "branch")
public class Branch {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "branch_id")
    private Long branchId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "institution_id", nullable = false)
    private Institution institution;

    @Column(name = "branch_code", nullable = false, length = 50)
    private String branchCode;

    @Column(name = "branch_name", nullable = false, length = 200)
    private String branchName;

    @Column(name = "intake", nullable = false)
    private Integer intake;

    protected Branch() {
    }

    public Branch(
            Institution institution,
            String branchCode,
            String branchName,
            Integer intake) {
        this.institution = institution;
        this.branchCode = branchCode;
        this.branchName = branchName;
        this.intake = intake;
    }

    public Long getBranchId() {
        return branchId;
    }

    public Institution getInstitution() {
        return institution;
    }

    public String getBranchCode() {
        return branchCode;
    }

    public String getBranchName() {
        return branchName;
    }

    public Integer getIntake() {
        return intake;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public void setBranchCode(String branchCode) {
        this.branchCode = branchCode;
    }

    public void setBranchName(String branchName) {
        this.branchName = branchName;
    }

    public void setIntake(Integer intake) {
        this.intake = intake;
    }
}
