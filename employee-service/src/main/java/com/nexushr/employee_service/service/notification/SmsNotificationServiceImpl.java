package com.nexushr.employee_service.service.notification;

import org.springframework.stereotype.Service;

@Service
public class SmsNotificationServiceImpl implements SmsNotificationService {

    @Override
    public void sendSms(String phoneNumber, String message) {

        System.out.println("========== SMS NOTIFICATION ==========");
        System.out.println("To: " + phoneNumber);
        System.out.println("Message: " + message);
        System.out.println("=======================================");
    }
}