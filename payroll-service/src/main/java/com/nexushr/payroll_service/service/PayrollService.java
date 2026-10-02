package com.nexushr.payroll_service.service;

import com.nexushr.payroll_service.dto.PayslipResponse;
import com.nexushr.payroll_service.entity.Payroll;
import com.nexushr.payroll_service.repository.PayrollRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class PayrollService {

    private final PayrollRepository payrollRepository;

    public PayrollService(PayrollRepository payrollRepository) {
        this.payrollRepository = payrollRepository;
    }

    public Payroll createPayroll(Payroll payroll) {

        BigDecimal taxDeduction = payroll.getTaxDeduction();

        if (taxDeduction == null) {
            taxDeduction = BigDecimal.ZERO;
        }

        BigDecimal netSalary = payroll.getBasicSalary()
                .add(payroll.getAllowances())
                .subtract(payroll.getDeductions())
                .subtract(taxDeduction);

        payroll.setNetSalary(netSalary);

        return payrollRepository.save(payroll);
    }

    public List<Payroll> getEmployeePayrolls(Long employeeId) {
        return payrollRepository.findByEmployeeId(employeeId);
    }

    public List<Payroll> getAllPayrolls() {
        return payrollRepository.findAll();
    }

    public PayslipResponse generatePayslip(Long payrollId) {

        Payroll payroll = payrollRepository.findById(payrollId)
                .orElseThrow(() ->
                        new RuntimeException("Payroll not found")
                );

        BigDecimal taxDeduction = payroll.getTaxDeduction();

        if (taxDeduction == null) {
            taxDeduction = BigDecimal.ZERO;
        }

        return new PayslipResponse(
                payroll.getId(),
                payroll.getEmployeeId(),
                payroll.getPayMonth(),
                payroll.getBasicSalary(),
                payroll.getAllowances(),
                payroll.getDeductions(),
                taxDeduction,
                payroll.getNetSalary()
        );
    }
}