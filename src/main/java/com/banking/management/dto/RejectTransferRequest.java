package com.banking.management.dto;

public class RejectTransferRequest {

    private int userId;
    private String rejectionReason;


    public RejectTransferRequest() {
    }


    public int getUserId() {
        return userId;
    }


    public void setUserId(int userId) {
        this.userId = userId;
    }


    public String getRejectionReason() {
        return rejectionReason;
    }


    public void setRejectionReason(
            String rejectionReason
    ) {
        this.rejectionReason = rejectionReason;
    }
}