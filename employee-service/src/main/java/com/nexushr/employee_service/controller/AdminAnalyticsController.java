package com.nexushr.employee_service.controller;

import com.nexushr.employee_service.dto.admin.AdminAnalyticsResponse;
import com.nexushr.employee_service.service.admin.AdminAnalyticsService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminAnalyticsController {

    private final AdminAnalyticsService adminAnalyticsService;

    public AdminAnalyticsController(
            AdminAnalyticsService adminAnalyticsService
    ) {
        this.adminAnalyticsService = adminAnalyticsService;
    }

    @GetMapping("/analytics")
    public AdminAnalyticsResponse getAnalytics() {
        return adminAnalyticsService.getAnalytics();
    }
}