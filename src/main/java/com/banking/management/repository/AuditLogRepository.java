package com.banking.management.repository;

import com.banking.management.model.AuditLog;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditLogRepository
        extends JpaRepository<AuditLog, Integer> {

    List<AuditLog> findByUserIdOrderByAuditIdDesc(
            int userId
    );

    List<AuditLog> findAllByOrderByAuditIdDesc();
}