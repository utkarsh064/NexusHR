package com.nexushr.employee_service.controller;

import com.nexushr.employee_service.dto.ai.SkillGapResponse;
import com.nexushr.employee_service.service.ai.SkillGapAnalysisService;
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
public class SkillGapController {

    private final SkillGapAnalysisService skillGapAnalysisService;

    public SkillGapController(
            SkillGapAnalysisService skillGapAnalysisService
    ) {
        this.skillGapAnalysisService =
                skillGapAnalysisService;
    }

    @GetMapping("/skill-gap/{employeeId}")
    public SkillGapResponse analyzeSkillGap(
            @PathVariable Long employeeId
    ) {

        return skillGapAnalysisService
                .analyzeEmployee(employeeId);
    }
}
