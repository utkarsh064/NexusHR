package com.nexushr.payroll_service.controller;

import com.nexushr.payroll_service.dto.PayslipResponse;
import com.nexushr.payroll_service.entity.Payroll;
import com.nexushr.payroll_service.service.PayrollService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/payrolls")
@CrossOrigin(
        origins = "http://localhost:5173",
        allowedHeaders = "*",
        methods = {
                RequestMethod.GET,
                RequestMethod.POST,
                RequestMethod.PUT,
                RequestMethod.DELETE,
                RequestMethod.OPTIONS
        }
)
public class PayrollController {

    private final PayrollService payrollService;

    public PayrollController(PayrollService payrollService) {
        this.payrollService = payrollService;
    }

    @PostMapping
    public ResponseEntity<Payroll> createPayroll(
            @RequestBody Payroll payroll) {

        return ResponseEntity.ok(
                payrollService.createPayroll(payroll)
        );
    }

    @GetMapping
    public ResponseEntity<List<Payroll>> getAllPayrolls() {

        return ResponseEntity.ok(
                payrollService.getAllPayrolls()
        );
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<Payroll>> getEmployeePayrolls(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                payrollService.getEmployeePayrolls(employeeId)
        );
    }

    @GetMapping("/{payrollId}/payslip")
    public ResponseEntity<PayslipResponse> generatePayslip(
            @PathVariable Long payrollId) {

        return ResponseEntity.ok(
                payrollService.generatePayslip(payrollId)
        );
    }
}