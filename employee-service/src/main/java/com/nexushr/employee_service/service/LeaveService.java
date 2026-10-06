package com.nexushr.employee_service.service;

import com.nexushr.employee_service.entity.Employee;
import com.nexushr.employee_service.entity.Leave;
import com.nexushr.employee_service.repository.EmployeeRepository;
import com.nexushr.employee_service.repository.LeaveRepository;
import com.nexushr.employee_service.service.notification.EmailNotificationService;
import com.nexushr.employee_service.service.notification.SmsNotificationService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaveService {

    private final LeaveRepository leaveRepository;
    private final EmployeeRepository employeeRepository;
    private final EmailNotificationService emailNotificationService;
    private final SmsNotificationService smsNotificationService;

    public LeaveService(
            LeaveRepository leaveRepository,
            EmployeeRepository employeeRepository,
            EmailNotificationService emailNotificationService,
            SmsNotificationService smsNotificationService) {

        this.leaveRepository = leaveRepository;
        this.employeeRepository = employeeRepository;
        this.emailNotificationService = emailNotificationService;
        this.smsNotificationService = smsNotificationService;
    }

    public Leave applyLeave(Leave leave) {
        leave.setStatus("PENDING");
        return leaveRepository.save(leave);
    }

    public List<Leave> getEmployeeLeaves(Long employeeId) {
        return leaveRepository.findByEmployeeId(employeeId);
    }

    public List<Leave> getAllLeaves() {
        return leaveRepository.findAll();
    }

    public Leave approveLeave(Long id) {

        Leave leave = getLeaveById(id);

        Employee employee = getEmployeeById(leave.getEmployeeId());

        leave.setStatus("APPROVED");

        Leave savedLeave = leaveRepository.save(leave);

        // Email notification
        emailNotificationService.sendEmail(
                employee.getEmail(),
                "Leave Approved",
                "Your leave request from "
                        + leave.getStartDate()
                        + " to "
                        + leave.getEndDate()
                        + " has been approved."
        );

        // SMS notification
        smsNotificationService.sendSms(
                employee.getPhone(),
                "Your leave request has been approved."
        );

        return savedLeave;
    }

    public Leave rejectLeave(Long id) {

        Leave leave = getLeaveById(id);

        Employee employee = getEmployeeById(leave.getEmployeeId());

        leave.setStatus("REJECTED");

        Leave savedLeave = leaveRepository.save(leave);

        // Email notification
        emailNotificationService.sendEmail(
                employee.getEmail(),
                "Leave Request Rejected",
                "Your leave request from "
                        + leave.getStartDate()
                        + " to "
                        + leave.getEndDate()
                        + " has been rejected."
        );

        // SMS notification
        smsNotificationService.sendSms(
                employee.getPhone(),
                "Your leave request has been rejected."
        );

        return savedLeave;
    }

    private Leave getLeaveById(Long id) {

        return leaveRepository.findById(id)
                .orElseThrow(
                        () -> new RuntimeException(
                                "Leave request not found"
                        )
                );
    }

    private Employee getEmployeeById(Long employeeId) {

        return employeeRepository.findById(employeeId)
                .orElseThrow(
                        () -> new RuntimeException(
                                "Employee not found with id: " + employeeId
                        )
                );
    }
}