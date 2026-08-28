package com.banking.management.service;

import com.banking.management.model.AuditLog;
import com.banking.management.model.Role;
import com.banking.management.model.Transfer;
import com.banking.management.model.User;
import com.banking.management.repository.TransferRepository;
import com.banking.management.dto.PendingTransferResponse;
import com.banking.management.model.Beneficiary;
import com.banking.management.repository.BeneficiaryRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransferService {
    private final BeneficiaryRepository beneficiaryRepository;

    private final TransferRepository transferRepository;
    private final AuditService auditService;
    


   public TransferService(
        TransferRepository transferRepository,
        AuditService auditService,
        BeneficiaryRepository beneficiaryRepository
) {

    this.transferRepository =
            transferRepository;

    this.auditService =
            auditService;

    this.beneficiaryRepository =
            beneficiaryRepository;

}


    // ============================================
    // CREATE TRANSFER
    // ============================================

    public Transfer createTransfer(
            User maker,
            Transfer transfer
    ) {

        if (
        maker.getRole() != Role.MAKER
        &&
        maker.getRole() != Role.CHECKER
) {

    throw new RuntimeException(
            "Only a Maker or Checker can create transfers"
    );
}


if (
        maker.getRole() == Role.MAKER
        &&
        transfer.getAmount()
                > maker.getTransactionLimit()
) {

    throw new RuntimeException(
            "Transfer amount exceeds your authorization limit"
    );
}


        transfer.setStatus(
                "PENDING"
        );


        transfer.setCreatedBy(
                maker.getUserId()
        );


        transfer.setCheckedBy(
                null
        );


        transfer.setRejectionReason(
                null
        );


        Transfer savedTransfer =
                transferRepository.save(
                        transfer
                );


        // ========================================
        // AUDIT LOG: TRANSFER CREATED
        // ========================================

        AuditLog auditLog =
                new AuditLog(
                        0,
                        maker.getUserId(),
                        "CREATE_TRANSFER",
                        "TRANSFER",
                        savedTransfer.getTransferId(),
                        null,
                        "PENDING",
                        "SUCCESS",
                        "Transfer created"
                );


        auditService.saveAuditLog(
                auditLog
        );


        return savedTransfer;
    }


    // ============================================
    // GET PENDING TRANSFERS
    // ============================================

   public List<PendingTransferResponse>
getPendingTransfers() {

    List<Transfer> transfers =
            transferRepository.findByStatus(
                    "PENDING"
            );


    return transfers.stream()
            .map(
                    transfer -> {

                        Beneficiary beneficiary =
                                beneficiaryRepository
                                        .findById(
                                                transfer.getBeneficiaryId()
                                        )
                                        .orElse(null);


                        String beneficiaryName =
                                beneficiary != null
                                        ? beneficiary.getBeneficiaryName()
                                        : "Unknown beneficiary";


                        String accountNumber =
                                beneficiary != null
                                        ? beneficiary.getAccountNumber()
                                        : "-";


                        return new PendingTransferResponse(

                                transfer.getTransferId(),

                                transfer.getBeneficiaryId(),

                                beneficiaryName,

                                accountNumber,

                                transfer.getAmount(),

                                transfer.getRemarks(),

                                transfer.getStatus(),

                                transfer.getCreatedBy()

                        );

                    }
            )
            .toList();
}


    // ============================================
    // GET TRANSFER BY ID
    // ============================================

    public Transfer getTransferById(
            int transferId
    ) {

        return transferRepository
                .findById(transferId)
                .orElse(null);
    }


    // ============================================
    // APPROVE TRANSFER
    // ============================================

    public Transfer approveTransfer(
            User checker,
            int transferId
    ) {

        if (
                checker.getRole() != Role.CHECKER
        ) {

            throw new RuntimeException(
                    "Only a Checker can approve transfers"
            );
        }


        Transfer transfer =
                transferRepository
                        .findById(
                                transferId
                        )
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Transfer not found"
                                )
                        );


        if (
                !transfer.getStatus()
                        .equals(
                                "PENDING"
                        )
        ) {

            throw new RuntimeException(
                    "Only pending transfers can be approved"
            );
        }


        if (
                transfer.getAmount()
                        > checker.getApprovalLimit()
        ) {

            throw new RuntimeException(
                    "Transfer amount exceeds your approval limit"
            );
        }


        if (
                transfer.getCreatedBy()
                        == checker.getUserId()
        ) {

            throw new RuntimeException(
                    "You cannot approve your own transfer"
            );
        }


        String oldStatus =
                transfer.getStatus();


        transfer.setStatus(
                "APPROVED"
        );


        transfer.setCheckedBy(
                checker.getUserId()
        );


        transfer.setRejectionReason(
                null
        );


        Transfer savedTransfer =
                transferRepository.save(
                        transfer
                );


        // ========================================
        // AUDIT LOG: TRANSFER APPROVED
        // ========================================

        AuditLog auditLog =
                new AuditLog(
                        0,
                        checker.getUserId(),
                        "APPROVE_TRANSFER",
                        "TRANSFER",
                        savedTransfer.getTransferId(),
                        oldStatus,
                        "APPROVED",
                        "SUCCESS",
                        "Transfer approved"
                );


        auditService.saveAuditLog(
                auditLog
        );


        return savedTransfer;
    }


    // ============================================
    // REJECT TRANSFER
    // ============================================

    public Transfer rejectTransfer(
            User checker,
            int transferId,
            String rejectionReason
    ) {

        if (
                checker.getRole() != Role.CHECKER
        ) {

            throw new RuntimeException(
                    "Only a Checker can reject transfers"
            );
        }


        Transfer transfer =
                transferRepository
                        .findById(
                                transferId
                        )
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Transfer not found"
                                )
                        );


        if (
                !transfer.getStatus()
                        .equals(
                                "PENDING"
                        )
        ) {

            throw new RuntimeException(
                    "Only pending transfers can be rejected"
            );
        }


        if (
                rejectionReason == null
                        ||
                rejectionReason.isBlank()
        ) {

            throw new RuntimeException(
                    "Rejection reason is required"
            );
        }


        if (
                transfer.getCreatedBy()
                        == checker.getUserId()
        ) {

            throw new RuntimeException(
                    "You cannot reject your own transfer"
            );
        }


        String oldStatus =
                transfer.getStatus();


        transfer.setStatus(
                "REJECTED"
        );


        transfer.setCheckedBy(
                checker.getUserId()
        );


        transfer.setRejectionReason(
                rejectionReason
        );


        Transfer savedTransfer =
                transferRepository.save(
                        transfer
                );


        // ========================================
        // AUDIT LOG: TRANSFER REJECTED
        // ========================================

        AuditLog auditLog =
                new AuditLog(
                        0,
                        checker.getUserId(),
                        "REJECT_TRANSFER",
                        "TRANSFER",
                        savedTransfer.getTransferId(),
                        oldStatus,
                        "REJECTED",
                        "SUCCESS",
                        rejectionReason
                );


        auditService.saveAuditLog(
                auditLog
        );


        return savedTransfer;
    }
}