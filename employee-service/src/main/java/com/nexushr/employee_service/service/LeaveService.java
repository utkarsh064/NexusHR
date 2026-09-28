package com.nexushr.employee_service.service;

import com.nexushr.employee_service.entity.Leave;
import com.nexushr.employee_service.repository.LeaveRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaveService {

    private final LeaveRepository leaveRepository;

    public LeaveService(LeaveRepository leaveRepository) {
        this.leaveRepository = leaveRepository;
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
        leave.setStatus("APPROVED");
        return leaveRepository.save(leave);
    }

    public Leave rejectLeave(Long id) {
        Leave leave = getLeaveById(id);
        leave.setStatus("REJECTED");
        return leaveRepository.save(leave);
    }

    private Leave getLeaveById(Long id) {
        return leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave request not found"));
    }
}