package com.nexushr.employee_service.controller;

import com.nexushr.employee_service.service.notification.SmsNotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/notifications/sms")
@CrossOrigin(
        origins = "http://localhost:5173",
        allowedHeaders = "*",
        methods = {
                RequestMethod.POST,
                RequestMethod.OPTIONS
        }
)
public class SmsNotificationController {

    private final SmsNotificationService smsNotificationService;

    public SmsNotificationController(
            SmsNotificationService smsNotificationService) {

        this.smsNotificationService = smsNotificationService;
    }

    @PostMapping("/send")
    public ResponseEntity<String> sendSms(
            @RequestParam String phoneNumber,
            @RequestParam String message) {

        smsNotificationService.sendSms(phoneNumber, message);

        return ResponseEntity.ok(
                "SMS notification sent successfully"
        );
    }
}