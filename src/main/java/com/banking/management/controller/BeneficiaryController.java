package com.banking.management.controller;

import com.banking.management.model.Beneficiary;
import com.banking.management.service.BeneficiaryService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/beneficiaries")
@CrossOrigin(
        origins = "http://127.0.0.1:5500"
)
public class BeneficiaryController {

    private final BeneficiaryService beneficiaryService;


    public BeneficiaryController(
            BeneficiaryService beneficiaryService
    ) {
        this.beneficiaryService =
                beneficiaryService;
    }


    // ============================================
    // CREATE BENEFICIARY
    //
    // POST /api/beneficiaries
    // ============================================

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Beneficiary createBeneficiary(
            @RequestBody Beneficiary beneficiary
    ) {

        return beneficiaryService.createBeneficiary(
                beneficiary
        );
    }


    // ============================================
    // GET BENEFICIARIES BY USER
    //
    // GET /api/beneficiaries?userId=1
    // ============================================

    @GetMapping
    public List<Beneficiary> getBeneficiaries(
            @RequestParam int userId
    ) {

        return beneficiaryService.getBeneficiariesByUser(
                userId
        );
    }
}