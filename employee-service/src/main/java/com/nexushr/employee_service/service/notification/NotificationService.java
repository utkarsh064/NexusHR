package com.nexushr.employee_service.service.notification;

import com.nexushr.employee_service.dto.notification.NotificationMessage;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class NotificationService {

    private final SimpMessagingTemplate messagingTemplate;

    public NotificationService(
            SimpMessagingTemplate messagingTemplate
    ) {
        this.messagingTemplate = messagingTemplate;
    }

    public void sendNotification(
            Long employeeId,
            NotificationMessage notification
    ) {

        messagingTemplate.convertAndSend(
                "/topic/notifications/" + employeeId,
                notification
        );
    }
}