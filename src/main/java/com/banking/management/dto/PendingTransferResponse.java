package com.banking.management.dto;

public class PendingTransferResponse {

    private int transferId;

    private int beneficiaryId;

    private String beneficiaryName;

    private String accountNumber;

    private double amount;

    private String remarks;

    private String status;

    private int createdBy;


    public PendingTransferResponse(
            int transferId,
            int beneficiaryId,
            String beneficiaryName,
            String accountNumber,
            double amount,
            String remarks,
            String status,
            int createdBy
    ) {

        this.transferId = transferId;
        this.beneficiaryId = beneficiaryId;
        this.beneficiaryName = beneficiaryName;
        this.accountNumber = accountNumber;
        this.amount = amount;
        this.remarks = remarks;
        this.status = status;
        this.createdBy = createdBy;

    }


    public int getTransferId() {
        return transferId;
    }


    public int getBeneficiaryId() {
        return beneficiaryId;
    }


    public String getBeneficiaryName() {
        return beneficiaryName;
    }


    public String getAccountNumber() {
        return accountNumber;
    }


    public double getAmount() {
        return amount;
    }


    public String getRemarks() {
        return remarks;
    }


    public String getStatus() {
        return status;
    }


    public int getCreatedBy() {
        return createdBy;
    }

}