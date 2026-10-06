package com.nexushr.employee_service.service.admin;

import com.nexushr.employee_service.dto.admin.AdminAnalyticsResponse;
import com.nexushr.employee_service.repository.AttendanceRepository;
import com.nexushr.employee_service.repository.EmployeeRepository;
import com.nexushr.employee_service.repository.LeaveRepository;
import com.nexushr.employee_service.repository.PerformanceRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AdminAnalyticsService {

    private final EmployeeRepository employeeRepository;
    private final AttendanceRepository attendanceRepository;
    private final LeaveRepository leaveRepository;
    private final PerformanceRepository performanceRepository;

    public AdminAnalyticsService(
            EmployeeRepository employeeRepository,
            AttendanceRepository attendanceRepository,
            LeaveRepository leaveRepository,
            PerformanceRepository performanceRepository
    ) {
        this.employeeRepository = employeeRepository;
        this.attendanceRepository = attendanceRepository;
        this.leaveRepository = leaveRepository;
        this.performanceRepository = performanceRepository;
    }

    public AdminAnalyticsResponse getAnalytics() {

        // 1. Total employees
        long totalEmployees = employeeRepository.count();

        // 2. Total departments
        long totalDepartments = employeeRepository.findAll()
                .stream()
                .map(employee -> employee.getDepartment())
                .filter(department ->
                        department != null &&
                                !department.trim().isEmpty()
                )
                .distinct()
                .count();

        // 3. Employees present today
        long presentEmployees =
                attendanceRepository.countByAttendanceDateAndStatus(
                        LocalDate.now(),
                        "PRESENT"
                );

        // 4. Pending leave requests
        long pendingLeaves =
                leaveRepository.countByStatus("PENDING");

        // 5. Total performance reviews
        long totalPerformanceReviews =
                performanceRepository.count();

        // 6. Average performance rating
        double averagePerformanceRating =
                performanceRepository.findAverageRating();

        // 7. High attrition risk employees
        long highAttritionRiskEmployees = calculateHighAttritionRisk();

        // 8. Average engagement score
        double averageEngagementScore = calculateAverageEngagement();

        return new AdminAnalyticsResponse(
                totalEmployees,
                totalDepartments,
                presentEmployees,
                pendingLeaves,
                totalPerformanceReviews,
                averagePerformanceRating,
                highAttritionRiskEmployees,
                averageEngagementScore
        );
    }

    private long calculateHighAttritionRisk() {

        long highRiskCount = 0;

        List<Long> employeeIds = employeeRepository.findAll()
                .stream()
                .map(employee -> employee.getId())
                .toList();

        for (Long employeeId : employeeIds) {

            int riskScore = 0;

            long attendanceCount =
                    attendanceRepository.findByEmployeeId(employeeId)
                            .stream()
                            .filter(attendance ->
                                    "PRESENT".equalsIgnoreCase(
                                            attendance.getStatus()
                                    )
                            )
                            .count();

            long leaveCount =
                    leaveRepository.findByEmployeeId(employeeId)
                            .stream()
                            .filter(leave ->
                                    "PENDING".equalsIgnoreCase(
                                            leave.getStatus()
                                    )
                            )
                            .count();

            double performanceRating =
                    performanceRepository.findByEmployeeId(employeeId)
                            .stream()
                            .mapToDouble(performance ->
                                    performance.getRating()
                            )
                            .average()
                            .orElse(0.0);

            if (attendanceCount < 5) {
                riskScore += 40;
            }

            if (leaveCount >= 2) {
                riskScore += 30;
            }

            if (performanceRating > 0 &&
                    performanceRating < 3) {
                riskScore += 30;
            }

            if (riskScore >= 70) {
                highRiskCount++;
            }
        }

        return highRiskCount;
    }

    private double calculateAverageEngagement() {

        long totalEmployees = employeeRepository.count();

        if (totalEmployees == 0) {
            return 0.0;
        }

        double totalScore = 0.0;

        for (var employee : employeeRepository.findAll()) {

            Long employeeId = employee.getId();

            long attendanceCount =
                    attendanceRepository.findByEmployeeId(employeeId)
                            .stream()
                            .filter(attendance ->
                                    "PRESENT".equalsIgnoreCase(
                                            attendance.getStatus()
                                    )
                            )
                            .count();

            long performanceCount =
                    performanceRepository.findByEmployeeId(employeeId)
                            .size();

            double score = 50.0;

            if (attendanceCount >= 5) {
                score += 25;
            }

            if (performanceCount >= 2) {
                score += 25;
            }

            if (score > 100) {
                score = 100;
            }

            totalScore += score;
        }

        return totalScore / totalEmployees;
    }
}