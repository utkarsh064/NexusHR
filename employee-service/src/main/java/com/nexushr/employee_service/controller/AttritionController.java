package com.nexushr.employee_service.controller;

import com.nexushr.employee_service.dto.ai.AttritionInsightResponse;
import com.nexushr.employee_service.service.ai.AttritionAnalysisService;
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
public class AttritionController {

    private final AttritionAnalysisService attritionAnalysisService;

    public AttritionController(
            AttritionAnalysisService attritionAnalysisService
    ) {
        this.attritionAnalysisService = attritionAnalysisService;
    }

    @GetMapping("/attrition/{employeeId}")
    public AttritionInsightResponse analyzeAttrition(
            @PathVariable Long employeeId
    ) {
        return attritionAnalysisService.analyzeEmployee(employeeId);
    }
}