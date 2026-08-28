package com.banking.management.repository;

import com.banking.management.model.Transfer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TransferRepository
        extends JpaRepository<Transfer, Integer> {

    List<Transfer> findByStatus(
            String status
    );
}