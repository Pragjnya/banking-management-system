package com.banking.management.service;

import com.banking.management.model.AuditLog;
import com.banking.management.model.Beneficiary;
import com.banking.management.repository.BeneficiaryRepository;

import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class BeneficiaryService {

    private final BeneficiaryRepository beneficiaryRepository;

    private final AuditService auditService;


    public BeneficiaryService(
            BeneficiaryRepository beneficiaryRepository,
            AuditService auditService
    ) {

        this.beneficiaryRepository =
                beneficiaryRepository;

        this.auditService =
                auditService;

    }


    // ============================================
    // CREATE BENEFICIARY
    // ============================================

    public Beneficiary createBeneficiary(
            Beneficiary beneficiary
    ) {

        boolean accountExists =
                beneficiaryRepository.existsByAccountNumber(
                        beneficiary.getAccountNumber()
                );


        if (accountExists) {

            throw new RuntimeException(
                    "Account number already exists"
            );

        }


        Beneficiary savedBeneficiary =
                beneficiaryRepository.save(
                        beneficiary
                );


        // ============================================
        // AUDIT TRAIL: BENEFICIARY CREATED
        // ============================================

        AuditLog auditLog =
                new AuditLog(
                        0,

                        savedBeneficiary.getCreatedBy(),

                        "BENEFICIARY_CREATED",

                        "BENEFICIARY",

                        savedBeneficiary.getBeneficiaryId(),

                        null,

                        savedBeneficiary.getAccountNumber(),

                        "SUCCESS",

                        "Beneficiary "
                                + savedBeneficiary.getBeneficiaryName()
                                + " added successfully"
                );


        auditService.saveAuditLog(
                auditLog
        );


        return savedBeneficiary;

    }


    // ============================================
    // GET BENEFICIARIES BY USER
    // ============================================

    public List<Beneficiary> getBeneficiariesByUser(
            int userId
    ) {

        return beneficiaryRepository.findByCreatedBy(
                userId
        );

    }

}