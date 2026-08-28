package com.banking.management.repository;

import com.banking.management.model.Beneficiary;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BeneficiaryRepository
        extends JpaRepository<Beneficiary, Integer> {

    boolean existsByAccountNumber(
            String accountNumber
    );

    List<Beneficiary> findByCreatedBy(
            int createdBy
    );
}