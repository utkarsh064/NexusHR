package com.nexushr.employee_service.dto.ai;

public class AttritionInsightResponse {

    private Long employeeId;

    private double riskScore;

    private String riskLevel;

    private String riskReason;

    private String recommendation;

    public AttritionInsightResponse() {
    }

    public AttritionInsightResponse(
            Long employeeId,
            double riskScore,
            String riskLevel,
            String riskReason,
            String recommendation
    ) {
        this.employeeId = employeeId;
        this.riskScore = riskScore;
        this.riskLevel = riskLevel;
        this.riskReason = riskReason;
        this.recommendation = recommendation;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public double getRiskScore() {
        return riskScore;
    }

    public void setRiskScore(double riskScore) {
        this.riskScore = riskScore;
    }

    public String getRiskLevel() {
        return riskLevel;
    }

    public void setRiskLevel(String riskLevel) {
        this.riskLevel = riskLevel;
    }

    public String getRiskReason() {
        return riskReason;
    }

    public void setRiskReason(String riskReason) {
        this.riskReason = riskReason;
    }

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(String recommendation) {
        this.recommendation = recommendation;
    }
}