package com.nexushr.payroll_service.repository;

import com.nexushr.payroll_service.entity.Payroll;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PayrollRepository extends JpaRepository<Payroll, Long> {

    List<Payroll> findByEmployeeId(Long employeeId);

    Optional<Payroll> findByEmployeeIdAndPayMonth(
            Long employeeId,
            String payMonth
    );
}