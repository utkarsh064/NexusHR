package com.nexushr.employee_service.controller;

import com.nexushr.employee_service.entity.Performance;
import com.nexushr.employee_service.service.PerformanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/performances")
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
public class PerformanceController {

    private final PerformanceService performanceService;

    public PerformanceController(
            PerformanceService performanceService) {
        this.performanceService = performanceService;
    }

    @PostMapping
    public ResponseEntity<Performance> createPerformance(
            @RequestBody Performance performance) {

        return ResponseEntity.ok(
                performanceService.createPerformance(performance)
        );
    }

    @GetMapping
    public ResponseEntity<List<Performance>> getAllPerformances() {

        return ResponseEntity.ok(
                performanceService.getAllPerformances()
        );
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<Performance>> getEmployeePerformances(
            @PathVariable Long employeeId) {

        return ResponseEntity.ok(
                performanceService.getEmployeePerformances(employeeId)
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Performance> getPerformanceById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                performanceService.getPerformanceById(id)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<Performance> updatePerformance(
            @PathVariable Long id,
            @RequestBody Performance performance) {

        return ResponseEntity.ok(
                performanceService.updatePerformance(
                        id,
                        performance
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePerformance(
            @PathVariable Long id) {

        performanceService.deletePerformance(id);

        return ResponseEntity.noContent().build();
    }
}