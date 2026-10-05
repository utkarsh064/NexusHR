package com.nexushr.employee_service.controller;

import com.nexushr.employee_service.dto.notification.NotificationMessage;
import com.nexushr.employee_service.service.notification.NotificationService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/notifications")
@CrossOrigin(
        origins = "http://localhost:5173",
        allowedHeaders = "*",
        methods = {
                RequestMethod.POST,
                RequestMethod.OPTIONS
        }
)
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(
            NotificationService notificationService
    ) {
        this.notificationService = notificationService;
    }

    @PostMapping("/send/{employeeId}")
    public String sendNotification(
            @PathVariable Long employeeId,
            @RequestBody NotificationMessage notification
    ) {

        notificationService.sendNotification(
                employeeId,
                notification
        );

        return "Notification sent successfully";
    }
}