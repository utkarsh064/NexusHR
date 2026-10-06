package com.nexushr.employee_service.controller;

import com.nexushr.employee_service.service.notification.EmailNotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/notifications/email")
@CrossOrigin(
        origins = "http://localhost:5173",
        allowedHeaders = "*",
        methods = {
                RequestMethod.POST,
                RequestMethod.OPTIONS
        }
)
public class EmailNotificationController {

    private final EmailNotificationService emailNotificationService;

    public EmailNotificationController(
            EmailNotificationService emailNotificationService
    ) {
        this.emailNotificationService = emailNotificationService;
    }

    @PostMapping("/send")
    public ResponseEntity<String> sendEmail(
            @RequestParam String to,
            @RequestParam String subject,
            @RequestParam String message
    ) {

        emailNotificationService.sendEmail(
                to,
                subject,
                message
        );

        return ResponseEntity.ok(
                "Email notification sent successfully"
        );
    }
}