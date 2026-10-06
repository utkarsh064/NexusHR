package com.nexushr.employee_service.dto.admin;

public class AdminAnalyticsResponse {

    private long totalEmployees;
    private long totalDepartments;
    private long presentEmployees;
    private long pendingLeaves;
    private long totalPerformanceReviews;
    private double averagePerformanceRating;
    private long highAttritionRiskEmployees;
    private double averageEngagementScore;

    public AdminAnalyticsResponse() {
    }

    public AdminAnalyticsResponse(
            long totalEmployees,
            long totalDepartments,
            long presentEmployees,
            long pendingLeaves,
            long totalPerformanceReviews,
            double averagePerformanceRating,
            long highAttritionRiskEmployees,
            double averageEngagementScore
    ) {
        this.totalEmployees = totalEmployees;
        this.totalDepartments = totalDepartments;
        this.presentEmployees = presentEmployees;
        this.pendingLeaves = pendingLeaves;
        this.totalPerformanceReviews = totalPerformanceReviews;
        this.averagePerformanceRating = averagePerformanceRating;
        this.highAttritionRiskEmployees = highAttritionRiskEmployees;
        this.averageEngagementScore = averageEngagementScore;
    }

    public long getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public long getTotalDepartments() {
        return totalDepartments;
    }

    public void setTotalDepartments(long totalDepartments) {
        this.totalDepartments = totalDepartments;
    }

    public long getPresentEmployees() {
        return presentEmployees;
    }

    public void setPresentEmployees(long presentEmployees) {
        this.presentEmployees = presentEmployees;
    }

    public long getPendingLeaves() {
        return pendingLeaves;
    }

    public void setPendingLeaves(long pendingLeaves) {
        this.pendingLeaves = pendingLeaves;
    }

    public long getTotalPerformanceReviews() {
        return totalPerformanceReviews;
    }

    public void setTotalPerformanceReviews(long totalPerformanceReviews) {
        this.totalPerformanceReviews = totalPerformanceReviews;
    }

    public double getAveragePerformanceRating() {
        return averagePerformanceRating;
    }

    public void setAveragePerformanceRating(double averagePerformanceRating) {
        this.averagePerformanceRating = averagePerformanceRating;
    }

    public long getHighAttritionRiskEmployees() {
        return highAttritionRiskEmployees;
    }

    public void setHighAttritionRiskEmployees(long highAttritionRiskEmployees) {
        this.highAttritionRiskEmployees = highAttritionRiskEmployees;
    }

    public double getAverageEngagementScore() {
        return averageEngagementScore;
    }

    public void setAverageEngagementScore(double averageEngagementScore) {
        this.averageEngagementScore = averageEngagementScore;
    }
}