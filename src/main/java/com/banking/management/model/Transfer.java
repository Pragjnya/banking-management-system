package com.banking.management.model;

import jakarta.persistence.*;

@Entity
@Table(name = "transfers")
public class Transfer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "transfer_id")
    private int transferId;

    @Column(name = "beneficiary_id")
    private int beneficiaryId;

    private double amount;

    private String remarks;

    private String status;

    @Column(name = "created_by")
    private int createdBy;

    @Column(name = "checked_by")
    private Integer checkedBy;

    @Column(name = "rejection_reason")
    private String rejectionReason;


    public Transfer() {
    }


    public Transfer(
            int transferId,
            int beneficiaryId,
            double amount,
            String remarks,
            String status,
            int createdBy,
            Integer checkedBy,
            String rejectionReason
    ) {
        this.transferId = transferId;
        this.beneficiaryId = beneficiaryId;
        this.amount = amount;
        this.remarks = remarks;
        this.status = status;
        this.createdBy = createdBy;
        this.checkedBy = checkedBy;
        this.rejectionReason = rejectionReason;
    }


    public int getTransferId() {
        return transferId;
    }

    public void setTransferId(int transferId) {
        this.transferId = transferId;
    }

    public int getBeneficiaryId() {
        return beneficiaryId;
    }

    public void setBeneficiaryId(int beneficiaryId) {
        this.beneficiaryId = beneficiaryId;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public int getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(int createdBy) {
        this.createdBy = createdBy;
    }

    public Integer getCheckedBy() {
        return checkedBy;
    }

    public void setCheckedBy(Integer checkedBy) {
        this.checkedBy = checkedBy;
    }

    public String getRejectionReason() {
        return rejectionReason;
    }

    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }
}