package com.nexushr.employee_service.dto.ai;

public class EngagementScoreResponse {

    private Long employeeId;
    private double engagementScore;
    private String engagementLevel;
    private String engagementReason;
    private String recommendation;

    public EngagementScoreResponse() {
    }

    public EngagementScoreResponse(
            Long employeeId,
            double engagementScore,
            String engagementLevel,
            String engagementReason,
            String recommendation
    ) {
        this.employeeId = employeeId;
        this.engagementScore = engagementScore;
        this.engagementLevel = engagementLevel;
        this.engagementReason = engagementReason;
        this.recommendation = recommendation;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public double getEngagementScore() {
        return engagementScore;
    }

    public void setEngagementScore(double engagementScore) {
        this.engagementScore = engagementScore;
    }

    public String getEngagementLevel() {
        return engagementLevel;
    }

    public void setEngagementLevel(String engagementLevel) {
        this.engagementLevel = engagementLevel;
    }

    public String getEngagementReason() {
        return engagementReason;
    }

    public void setEngagementReason(String engagementReason) {
        this.engagementReason = engagementReason;
    }

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(String recommendation) {
        this.recommendation = recommendation;
    }
}