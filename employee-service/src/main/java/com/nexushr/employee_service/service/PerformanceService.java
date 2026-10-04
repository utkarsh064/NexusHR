package com.nexushr.employee_service.service;

import com.nexushr.employee_service.entity.Performance;
import com.nexushr.employee_service.repository.PerformanceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PerformanceService {

    private final PerformanceRepository performanceRepository;

    public PerformanceService(
            PerformanceRepository performanceRepository
    ) {
        this.performanceRepository = performanceRepository;
    }

    public Performance createPerformance(
            Performance performance
    ) {
        return performanceRepository.save(performance);
    }

    public List<Performance> getEmployeePerformances(
            Long employeeId
    ) {
        return performanceRepository.findByEmployeeId(employeeId);
    }

    public List<Performance> getAllPerformances() {
        return performanceRepository.findAll();
    }

    public Performance getPerformanceById(
            Long id
    ) {
        return performanceRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Performance record not found"
                        )
                );
    }

    public Performance updatePerformance(
            Long id,
            Performance updatedPerformance
    ) {

        Performance existingPerformance =
                getPerformanceById(id);

        existingPerformance.setEmployeeId(
                updatedPerformance.getEmployeeId()
        );

        existingPerformance.setReviewPeriod(
                updatedPerformance.getReviewPeriod()
        );

        existingPerformance.setGoals(
                updatedPerformance.getGoals()
        );

        existingPerformance.setReviewComments(
                updatedPerformance.getReviewComments()
        );

        existingPerformance.setRating(
                updatedPerformance.getRating()
        );

        existingPerformance.setFeedback(
                updatedPerformance.getFeedback()
        );

        return performanceRepository.save(
                existingPerformance
        );
    }

    public void deletePerformance(Long id) {

        Performance performance =
                getPerformanceById(id);

        performanceRepository.delete(performance);
    }
}