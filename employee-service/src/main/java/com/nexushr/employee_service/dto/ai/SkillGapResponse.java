package com.nexushr.employee_service.dto.ai;

import java.util.List;

public class SkillGapResponse {

    private Long employeeId;

    private List<String> currentSkills;

    private List<String> requiredSkills;

    private List<String> missingSkills;

    private List<String> recommendations;

    public SkillGapResponse() {
    }

    public SkillGapResponse(
            Long employeeId,
            List<String> currentSkills,
            List<String> requiredSkills,
            List<String> missingSkills,
            List<String> recommendations
    ) {
        this.employeeId = employeeId;
        this.currentSkills = currentSkills;
        this.requiredSkills = requiredSkills;
        this.missingSkills = missingSkills;
        this.recommendations = recommendations;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public List<String> getCurrentSkills() {
        return currentSkills;
    }

    public void setCurrentSkills(List<String> currentSkills) {
        this.currentSkills = currentSkills;
    }

    public List<String> getRequiredSkills() {
        return requiredSkills;
    }

    public void setRequiredSkills(List<String> requiredSkills) {
        this.requiredSkills = requiredSkills;
    }

    public List<String> getMissingSkills() {
        return missingSkills;
    }

    public void setMissingSkills(List<String> missingSkills) {
        this.missingSkills = missingSkills;
    }

    public List<String> getRecommendations() {
        return recommendations;
    }

    public void setRecommendations(List<String> recommendations) {
        this.recommendations = recommendations;
    }
}