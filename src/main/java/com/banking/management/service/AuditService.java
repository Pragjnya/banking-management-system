package com.banking.management.service;

import com.banking.management.model.AuditLog;
import com.banking.management.repository.AuditLogRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuditService {

    private final AuditLogRepository auditLogRepository;


    public AuditService(
            AuditLogRepository auditLogRepository
    ) {
        this.auditLogRepository =
                auditLogRepository;
    }


    // ============================================
    // SAVE AUDIT LOG
    // ============================================

public AuditLog saveAuditLog(
        AuditLog auditLog
) {

    System.out.println(
            "AUDIT TRAIL: Saving action = "
                    + auditLog.getActionType()
    );

    System.out.println(
            "AUDIT TRAIL: User ID = "
                    + auditLog.getUserId()
    );

    AuditLog savedAuditLog =
            auditLogRepository.save(
                    auditLog
            );

    System.out.println(
            "AUDIT TRAIL: Saved successfully with ID = "
                    + savedAuditLog.getAuditId()
    );

    return savedAuditLog;

}

    // ============================================
    // GET HISTORY OF ONE USER
    // ============================================

    public List<AuditLog> getUserHistory(
            int userId
    ) {

        return auditLogRepository
                .findByUserIdOrderByAuditIdDesc(
                        userId
                );
    }


    // ============================================
    // GET ALL AUDIT LOGS
    // ============================================

    public List<AuditLog> getAllAuditLogs() {

        return auditLogRepository
                .findAllByOrderByAuditIdDesc();
    }
}