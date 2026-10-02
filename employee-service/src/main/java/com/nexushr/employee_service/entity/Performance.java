package com.nexushr.employee_service.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "performances")
public class Performance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long employeeId;

    @Column(nullable = false)
    private String reviewPeriod;

    @Column(nullable = false)
    private String goals;

    @Column(nullable = false)
    private String reviewComments;

    @Column(nullable = false)
    private Integer rating;

    @Column(nullable = false)
    private String feedback;

    public Performance() {
    }

    public Performance(
            Long employeeId,
            String reviewPeriod,
            String goals,
            String reviewComments,
            Integer rating,
            String feedback
    ) {
        this.employeeId = employeeId;
        this.reviewPeriod = reviewPeriod;
        this.goals = goals;
        this.reviewComments = reviewComments;
        this.rating = rating;
        this.feedback = feedback;
    }

    public Long getId() {
        return id;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public String getReviewPeriod() {
        return reviewPeriod;
    }

    public void setReviewPeriod(String reviewPeriod) {
        this.reviewPeriod = reviewPeriod;
    }

    public String getGoals() {
        return goals;
    }

    public void setGoals(String goals) {
        this.goals = goals;
    }

    public String getReviewComments() {
        return reviewComments;
    }

    public void setReviewComments(String reviewComments) {
        this.reviewComments = reviewComments;
    }

    public Integer getRating() {
        return rating;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }
}