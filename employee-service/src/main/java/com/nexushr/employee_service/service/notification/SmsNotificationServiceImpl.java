package com.nexushr.employee_service.service.notification;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

@Service
public class SmsNotificationServiceImpl implements SmsNotificationService {

    private final RestClient restClient;

    private final String accountSid;
    private final String authToken;
    private final String twilioPhoneNumber;

    public SmsNotificationServiceImpl() {

        this.accountSid = System.getenv("TWILIO_ACCOUNT_SID");
        this.authToken = System.getenv("TWILIO_AUTH_TOKEN");
        this.twilioPhoneNumber = System.getenv("TWILIO_PHONE_NUMBER");

        if (accountSid == null || authToken == null || twilioPhoneNumber == null) {
            throw new IllegalStateException(
                    "Twilio environment variables are not configured."
            );
        }

        this.restClient = RestClient.builder()
                .baseUrl("https://api.twilio.com")
                .build();
    }

    @Override
    public void sendSms(String phoneNumber, String message) {

        String credentials = accountSid + ":" + authToken;

        String encodedCredentials = Base64.getEncoder()
                .encodeToString(
                        credentials.getBytes(StandardCharsets.UTF_8)
                );

        restClient.post()
                .uri("/2010-04-01/Accounts/{accountSid}/Messages.json", accountSid)
                .header(
                        "Authorization",
                        "Basic " + encodedCredentials
                )
                .header(
                        "Content-Type",
                        "application/x-www-form-urlencoded"
                )
                .body(
                        "To=" + encode(phoneNumber)
                                + "&From=" + encode(twilioPhoneNumber)
                                + "&Body=" + encode("sms_internal_alerts")
                )
                .retrieve()
                .toBodilessEntity();
    }

    private String encode(String value) {
        return java.net.URLEncoder
                .encode(value, StandardCharsets.UTF_8);
    }
}