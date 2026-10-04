package com.nexushr.employee_service.controller;

import com.nexushr.employee_service.dto.ai.EngagementScoreResponse;
import com.nexushr.employee_service.service.ai.EngagementScoringService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/ai")
@CrossOrigin(
        origins = "http://localhost:5173",
        allowedHeaders = "*",
        methods = {
                RequestMethod.GET,
                RequestMethod.POST,
                RequestMethod.OPTIONS
        }
)
public class EngagementScoreController {

    private final EngagementScoringService engagementScoringService;

    public EngagementScoreController(
            EngagementScoringService engagementScoringService
    ) {
        this.engagementScoringService = engagementScoringService;
    }

    @GetMapping("/engagement/{employeeId}")
    public EngagementScoreResponse calculateEngagement(
            @PathVariable Long employeeId
    ) {
        return engagementScoringService
                .calculateEngagement(employeeId);
    }
}