package com.nexushr.employee_service.service.notification;

public interface SmsNotificationService {

    void sendSms(String phoneNumber, String message);
}