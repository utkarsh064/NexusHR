package com.nexushr.employee_service.service.notification;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

@Service
public class SmsNotificationServiceImpl implements SmsNotificationService {

    private static final Logger log =
            LoggerFactory.getLogger(SmsNotificationServiceImpl.class);

    private final RestClient restClient;
    private final String accountSid;
    private final String authToken;
    private final String twilioPhoneNumber;
    private final boolean twilioConfigured;

    public SmsNotificationServiceImpl() {
        this.accountSid = System.getenv("TWILIO_ACCOUNT_SID");
        this.authToken = System.getenv("TWILIO_AUTH_TOKEN");
        this.twilioPhoneNumber = System.getenv("TWILIO_PHONE_NUMBER");

        this.twilioConfigured =
                hasText(accountSid)
                && hasText(authToken)
                && hasText(twilioPhoneNumber);

        if (twilioConfigured) {
            this.restClient = RestClient.builder()
                    .baseUrl("https://api.twilio.com")
                    .build();
        } else {
            this.restClient = null;
            log.warn("Twilio is not configured. SMS notifications are disabled.");
        }
    }

    @Override
    public void sendSms(String phoneNumber, String message) {
        if (!twilioConfigured) {
            log.warn("SMS skipped because Twilio is not configured.");
            return;
        }

        String credentials = accountSid + ":" + authToken;
        String encodedCredentials = Base64.getEncoder()
                .encodeToString(credentials.getBytes(StandardCharsets.UTF_8));

        String body = "To=" + encode(phoneNumber)
                + "&From=" + encode(twilioPhoneNumber)
                + "&Body=" + encode(message);

        restClient.post()
                .uri("/2010-04-01/Accounts/{accountSid}/Messages.json",
                        accountSid)
                .header("Authorization", "Basic " + encodedCredentials)
                .header("Content-Type", "application/x-www-form-urlencoded")
                .body(body)
                .retrieve()
                .toBodilessEntity();
    }

    private boolean hasText(String value) {
        return value != null && !value.isBlank();
    }

    private String encode(String value) {
        return java.net.URLEncoder.encode(value, StandardCharsets.UTF_8);
    }
}
