package com.nexushr.employee_service.repository;

import com.nexushr.employee_service.entity.Performance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface PerformanceRepository extends JpaRepository<Performance, Long> {

    List<Performance> findByEmployeeId(Long employeeId);

    @Query("SELECT COALESCE(AVG(p.rating), 0) FROM Performance p")
    double findAverageRating();
}