package com.banking.management.controller;

import com.banking.management.dto.ApproveTransferRequest;
import com.banking.management.dto.CreateTransferRequest;
import com.banking.management.dto.RejectTransferRequest;
import com.banking.management.model.Transfer;
import com.banking.management.model.User;
import com.banking.management.service.TransferService;
import com.banking.management.service.UserService;
import com.banking.management.dto.PendingTransferResponse;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transfers")
@CrossOrigin(
        origins = "http://127.0.0.1:5500"
)
public class TransferController {

    private final TransferService transferService;
    private final UserService userService;


    public TransferController(
            TransferService transferService,
            UserService userService
    ) {
        this.transferService = transferService;
        this.userService = userService;
    }


    // ============================================
    // CREATE TRANSFER
    //
    // POST /api/transfers
    // ============================================

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Transfer createTransfer(
            @RequestBody CreateTransferRequest request
    ) {

        User maker =
                userService.getUserById(
                        request.getUserId()
                );


        if (maker == null) {

            throw new RuntimeException(
                    "User not found"
            );
        }


        Transfer transfer =
                new Transfer(
                        0,
                        request.getBeneficiaryId(),
                        request.getAmount(),
                        request.getRemarks(),
                        "PENDING",
                        maker.getUserId(),
                        null,
                        null
                );


        return transferService.createTransfer(
                maker,
                transfer
        );
    }


    // ============================================
    // GET PENDING TRANSFERS
    //
    // GET /api/transfers/pending
    // ============================================

  @GetMapping("/pending")
public List<PendingTransferResponse>
getPendingTransfers() {

    return transferService
            .getPendingTransfers();
}


    // ============================================
    // APPROVE TRANSFER
    //
    // POST /api/transfers/{transferId}/approve
    // ============================================

    @PostMapping("/{transferId}/approve")
    public Transfer approveTransfer(
            @PathVariable int transferId,
            @RequestBody ApproveTransferRequest request
    ) {

        User checker =
                userService.getUserById(
                        request.getUserId()
                );


        if (checker == null) {

            throw new RuntimeException(
                    "Checker not found"
            );
        }


        return transferService.approveTransfer(
                checker,
                transferId
        );
    }


    // ============================================
    // REJECT TRANSFER
    //
    // POST /api/transfers/{transferId}/reject
    // ============================================

    @PostMapping("/{transferId}/reject")
    public Transfer rejectTransfer(
            @PathVariable int transferId,
            @RequestBody RejectTransferRequest request
    ) {

        User checker =
                userService.getUserById(
                        request.getUserId()
                );


        if (checker == null) {

            throw new RuntimeException(
                    "Checker not found"
            );
        }


        return transferService.rejectTransfer(
                checker,
                transferId,
                request.getRejectionReason()
        );
    }
}