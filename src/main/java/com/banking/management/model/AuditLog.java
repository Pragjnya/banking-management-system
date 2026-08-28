package com.banking.management.model;

import jakarta.persistence.*;

@Entity
@Table(name = "audit_trail")
public class AuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "audit_id")
    private int auditId;

    @Column(name = "user_id")
    private int userId;

    @Column(name = "action_type")
    private String actionType;

    @Column(name = "entity_type")
    private String entityType;

    @Column(name = "entity_id")
    private Integer entityId;

    @Column(name = "old_value")
    private String oldValue;

    @Column(name = "new_value")
    private String newValue;

    @Column(name = "status")
    private String status;

    @Column(name = "remarks")
    private String remarks;


    public AuditLog() {
    }


    public AuditLog(
            int auditId,
            int userId,
            String actionType,
            String entityType,
            Integer entityId,
            String oldValue,
            String newValue,
            String status,
            String remarks
    ) {

        this.auditId = auditId;
        this.userId = userId;
        this.actionType = actionType;
        this.entityType = entityType;
        this.entityId = entityId;
        this.oldValue = oldValue;
        this.newValue = newValue;
        this.status = status;
        this.remarks = remarks;

    }


    public int getAuditId() {
        return auditId;
    }

    public void setAuditId(
            int auditId
    ) {
        this.auditId = auditId;
    }


    public int getUserId() {
        return userId;
    }

    public void setUserId(
            int userId
    ) {
        this.userId = userId;
    }


    public String getActionType() {
        return actionType;
    }

    public void setActionType(
            String actionType
    ) {
        this.actionType = actionType;
    }


    public String getEntityType() {
        return entityType;
    }

    public void setEntityType(
            String entityType
    ) {
        this.entityType = entityType;
    }


    public Integer getEntityId() {
        return entityId;
    }

    public void setEntityId(
            Integer entityId
    ) {
        this.entityId = entityId;
    }


    public String getOldValue() {
        return oldValue;
    }

    public void setOldValue(
            String oldValue
    ) {
        this.oldValue = oldValue;
    }


    public String getNewValue() {
        return newValue;
    }

    public void setNewValue(
            String newValue
    ) {
        this.newValue = newValue;
    }


    public String getStatus() {
        return status;
    }

    public void setStatus(
            String status
    ) {
        this.status = status;
    }


    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(
            String remarks
    ) {
        this.remarks = remarks;
    }

}