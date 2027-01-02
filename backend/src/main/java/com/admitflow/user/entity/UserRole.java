
package com.admitflow.user.entity;

import com.admitflow.institution.entity.Institution;
import com.admitflow.role.entity.Role;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinColumns;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "user_role")
public class UserRole {

    @EmbeddedId
    private UserRoleId id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumns({
            @JoinColumn(
                    name = "user_id",
                    referencedColumnName = "user_id",
                    insertable = false,
                    updatable = false
            ),
            @JoinColumn(
                    name = "institution_id",
                    referencedColumnName = "institution_id",
                    insertable = false,
                    updatable = false
            )
    })
    private AppUser user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "role_id",
            referencedColumnName = "role_id",
            insertable = false,
            updatable = false
    )
    private Role role;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "institution_id",
            referencedColumnName = "institution_id",
            insertable = false,
            updatable = false
    )
    private Institution institution;

    protected UserRole() {
    }

    public UserRole(AppUser user, Role role, Institution institution) {
        this.user = user;
        this.role = role;
        this.institution = institution;

        this.id = new UserRoleId(
                user.getUserId(),
                role.getRoleId(),
                institution.getInstitutionId()
        );
    }

    public UserRoleId getId() {
        return id;
    }

    public AppUser getUser() {
        return user;
    }

    public Role getRole() {
        return role;
    }

    public Institution getInstitution() {
        return institution;
    }
}
