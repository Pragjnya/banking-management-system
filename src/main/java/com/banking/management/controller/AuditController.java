package com.banking.management.controller;

import com.banking.management.model.AuditLog;
import com.banking.management.service.AuditService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/audit")
@CrossOrigin(
        origins = "http://127.0.0.1:5500"
)
public class AuditController {

    private final AuditService auditService;


    public AuditController(
            AuditService auditService
    ) {
        this.auditService = auditService;
    }


    // ============================================
    // GET HISTORY OF ONE USER
    //
    // GET /api/audit/user/2
    // ============================================

    @GetMapping("/user/{userId}")
    public List<AuditLog> getUserHistory(
            @PathVariable int userId
    ) {

        return auditService.getUserHistory(
                userId
        );
    }


    // ============================================
    // GET ALL AUDIT HISTORY
    //
    // GET /api/audit
    // ============================================

    @GetMapping
    public List<AuditLog> getAllAuditLogs() {

        return auditService.getAllAuditLogs();
    }
}