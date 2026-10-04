package com.nexushr.employee_service.service.ai;

import com.nexushr.employee_service.dto.ai.AttritionInsightResponse;
import com.nexushr.employee_service.entity.Attendance;
import com.nexushr.employee_service.entity.Leave;
import com.nexushr.employee_service.entity.Performance;
import com.nexushr.employee_service.service.AttendanceService;
import com.nexushr.employee_service.service.LeaveService;
import com.nexushr.employee_service.service.PerformanceService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AttritionAnalysisService {

    private final AttendanceService attendanceService;
    private final LeaveService leaveService;
    private final PerformanceService performanceService;

    public AttritionAnalysisService(
            AttendanceService attendanceService,
            LeaveService leaveService,
            PerformanceService performanceService
    ) {
        this.attendanceService = attendanceService;
        this.leaveService = leaveService;
        this.performanceService = performanceService;
    }

    public AttritionInsightResponse analyzeEmployee(Long employeeId) {

        // ==========================================
        // 1. ATTENDANCE DATA
        // ==========================================

        List<Attendance> attendanceRecords =
                attendanceService.getEmployeeAttendance(employeeId);

        int totalAttendanceRecords =
                attendanceRecords.size();

        long presentDays = attendanceRecords.stream()
                .filter(attendance ->
                        "PRESENT".equalsIgnoreCase(
                                attendance.getStatus()
                        ))
                .count();

        double attendancePercentage =
                totalAttendanceRecords == 0
                        ? 0.0
                        : (presentDays * 100.0)
                        / totalAttendanceRecords;

        // Attendance Risk Score
        double attendanceRiskScore;

        if (attendancePercentage >= 90) {
            attendanceRiskScore = 10;
        } else if (attendancePercentage >= 75) {
            attendanceRiskScore = 30;
        } else if (attendancePercentage >= 60) {
            attendanceRiskScore = 60;
        } else {
            attendanceRiskScore = 85;
        }

        // ==========================================
        // 2. LEAVE DATA
        // ==========================================

        List<Leave> leaveRecords =
                leaveService.getEmployeeLeaves(employeeId);

        int totalLeaveRequests =
                leaveRecords.size();

        long pendingLeaves = leaveRecords.stream()
                .filter(leave ->
                        "PENDING".equalsIgnoreCase(
                                leave.getStatus()
                        ))
                .count();

        long rejectedLeaves = leaveRecords.stream()
                .filter(leave ->
                        "REJECTED".equalsIgnoreCase(
                                leave.getStatus()
                        ))
                .count();

        // Leave Risk Score
        double leaveRiskScore;

        if (totalLeaveRequests == 0) {

            leaveRiskScore = 0;

        } else if (
                pendingLeaves >= 2 ||
                        rejectedLeaves >= 2
        ) {

            leaveRiskScore = 80;

        } else if (
                pendingLeaves == 1 ||
                        rejectedLeaves == 1
        ) {

            leaveRiskScore = 50;

        } else {

            leaveRiskScore = 20;
        }

        // ==========================================
        // 3. PERFORMANCE DATA
        // ==========================================

        List<Performance> performanceRecords =
                performanceService
                        .getEmployeePerformances(employeeId);

        int totalPerformanceReviews =
                performanceRecords.size();

        double averageRating = 0.0;

        if (!performanceRecords.isEmpty()) {

            double totalRating =
                    performanceRecords.stream()
                            .mapToInt(Performance::getRating)
                            .sum();

            averageRating =
                    totalRating / totalPerformanceReviews;
        }

        // Performance Risk Score
        double performanceRiskScore;

        if (totalPerformanceReviews == 0) {

            // No performance review available
            performanceRiskScore = 50;

        } else if (averageRating >= 4) {

            performanceRiskScore = 10;

        } else if (averageRating >= 3) {

            performanceRiskScore = 30;

        } else if (averageRating >= 2) {

            performanceRiskScore = 60;

        } else {

            performanceRiskScore = 85;
        }

        // ==========================================
        // 4. COMBINED ATTRITION RISK SCORE
        // ==========================================

        double combinedRiskScore =
                (attendanceRiskScore * 0.4)
                        + (leaveRiskScore * 0.2)
                        + (performanceRiskScore * 0.4);

        // ==========================================
        // 5. RISK LEVEL
        // ==========================================

        String riskLevel;

        if (combinedRiskScore >= 70) {

            riskLevel = "HIGH";

        } else if (combinedRiskScore >= 40) {

            riskLevel = "MEDIUM";

        } else {

            riskLevel = "LOW";
        }

        // ==========================================
        // 6. RISK REASON
        // ==========================================

        String riskReason;

        if (combinedRiskScore >= 70) {

            riskReason =
                    "High attrition risk based on attendance, leave and performance patterns.";

        } else if (combinedRiskScore >= 40) {

            riskReason =
                    "Moderate attrition risk based on attendance, leave and performance patterns.";

        } else {

            riskReason =
                    "Low attrition risk based on current attendance, leave and performance patterns.";
        }

        // ==========================================
        // 7. RECOMMENDATION
        // ==========================================

        String recommendation;

        if (combinedRiskScore >= 70) {

            recommendation =
                    "HR should review employee engagement, attendance, leave and performance concerns.";

        } else if (combinedRiskScore >= 40) {

            recommendation =
                    "Manager should monitor employee engagement and discuss possible workplace concerns.";

        } else {

            recommendation =
                    "No immediate action is required. Continue monitoring employee engagement.";
        }

        // ==========================================
        // 8. RETURN ATTRITION INSIGHT
        // ==========================================

        return new AttritionInsightResponse(
                employeeId,
                combinedRiskScore,
                riskLevel,
                riskReason,
                recommendation
        );
    }
}