package com.nexushr.employee_service.service.ai;

import com.nexushr.employee_service.dto.ai.EngagementScoreResponse;
import com.nexushr.employee_service.entity.Attendance;
import com.nexushr.employee_service.entity.Leave;
import com.nexushr.employee_service.entity.Performance;
import com.nexushr.employee_service.service.AttendanceService;
import com.nexushr.employee_service.service.LeaveService;
import com.nexushr.employee_service.service.PerformanceService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EngagementScoringService {

    private final AttendanceService attendanceService;
    private final LeaveService leaveService;
    private final PerformanceService performanceService;

    public EngagementScoringService(
            AttendanceService attendanceService,
            LeaveService leaveService,
            PerformanceService performanceService
    ) {
        this.attendanceService = attendanceService;
        this.leaveService = leaveService;
        this.performanceService = performanceService;
    }

    public EngagementScoreResponse calculateEngagement(Long employeeId) {

        // ==========================================
        // ATTENDANCE SCORE
        // ==========================================

        List<Attendance> attendanceRecords =
                attendanceService.getEmployeeAttendance(employeeId);

        int totalAttendanceRecords = attendanceRecords.size();

        long presentDays = attendanceRecords.stream()
                .filter(attendance ->
                        "PRESENT".equalsIgnoreCase(attendance.getStatus()))
                .count();

        double attendanceScore;

        if (totalAttendanceRecords == 0) {
            attendanceScore = 50;
        } else {
            attendanceScore =
                    (presentDays * 100.0) / totalAttendanceRecords;
        }


        // ==========================================
        // LEAVE SCORE
        // ==========================================

        List<Leave> leaveRecords =
                leaveService.getEmployeeLeaves(employeeId);

        long approvedLeaves = leaveRecords.stream()
                .filter(leave ->
                        "APPROVED".equalsIgnoreCase(leave.getStatus()))
                .count();

        long pendingLeaves = leaveRecords.stream()
                .filter(leave ->
                        "PENDING".equalsIgnoreCase(leave.getStatus()))
                .count();

        long rejectedLeaves = leaveRecords.stream()
                .filter(leave ->
                        "REJECTED".equalsIgnoreCase(leave.getStatus()))
                .count();

        double leaveScore = 100;

        leaveScore -= approvedLeaves * 5;
        leaveScore -= pendingLeaves * 10;
        leaveScore -= rejectedLeaves * 5;

        leaveScore = Math.max(leaveScore, 0);


        // ==========================================
        // PERFORMANCE SCORE
        // ==========================================

        List<Performance> performanceRecords =
                performanceService.getEmployeePerformances(employeeId);

        double performanceScore;

        if (performanceRecords.isEmpty()) {

            performanceScore = 50;

        } else {

            double totalRating = performanceRecords.stream()
                    .mapToInt(Performance::getRating)
                    .sum();

            double averageRating =
                    totalRating / performanceRecords.size();

            performanceScore =
                    (averageRating / 5.0) * 100;
        }


        // ==========================================
        // FINAL ENGAGEMENT SCORE
        // ==========================================

        double engagementScore =
                (attendanceScore * 0.4)
                        + (leaveScore * 0.2)
                        + (performanceScore * 0.4);

        engagementScore =
                Math.round(engagementScore * 10.0) / 10.0;


        // ==========================================
        // ENGAGEMENT LEVEL
        // ==========================================

        String engagementLevel;

        if (engagementScore >= 75) {

            engagementLevel = "HIGH";

        } else if (engagementScore >= 50) {

            engagementLevel = "MEDIUM";

        } else {

            engagementLevel = "LOW";
        }


        // ==========================================
        // ENGAGEMENT REASON
        // ==========================================

        String engagementReason;

        if (engagementLevel.equals("HIGH")) {

            engagementReason =
                    "Strong attendance and performance with healthy leave activity.";

        } else if (engagementLevel.equals("MEDIUM")) {

            engagementReason =
                    "Moderate engagement based on attendance, leave and performance patterns.";

        } else {

            engagementReason =
                    "Low engagement based on attendance, leave and performance patterns.";
        }


        // ==========================================
        // RECOMMENDATION
        // ==========================================

        String recommendation;

        if (engagementLevel.equals("HIGH")) {

            recommendation =
                    "Continue recognition, regular feedback and employee engagement activities.";

        } else if (engagementLevel.equals("MEDIUM")) {

            recommendation =
                    "Manager should maintain regular communication and identify opportunities to improve engagement.";

        } else {

            recommendation =
                    "HR and manager should discuss employee concerns and create an engagement improvement plan.";
        }


        return new EngagementScoreResponse(
                employeeId,
                engagementScore,
                engagementLevel,
                engagementReason,
                recommendation
        );
    }
}