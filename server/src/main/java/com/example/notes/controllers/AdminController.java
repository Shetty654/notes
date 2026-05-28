package com.example.notes.controllers;

import com.example.notes.payloads.SystemMetricsDTO;
import com.example.notes.services.UserService;
import lombok.AllArgsConstructor;
import org.springframework.boot.micrometer.metrics.actuate.endpoint.MetricsEndpoint;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("api/admin")
@PreAuthorize("hasRole('ADMIN')")
@AllArgsConstructor
public class AdminController {
    private final UserService userService;
    private final MetricsEndpoint metricsEndpoint;

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers(){
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/insights/system-metrics")
    public ResponseEntity<?> getSystemMetrics(){
        Double cpuUsage = metricsEndpoint.metric("process.cpu.usage", null).getMeasurements().get(0).getValue()*100;
        Double processUptime = metricsEndpoint.metric("process.uptime", null).getMeasurements().get(0).getValue()/3600.0;
        Double memoryCommited = metricsEndpoint.metric("jvm.memory.committed", List.of("area:heap")).getMeasurements().get(0).getValue();
        Double memoryUsed = metricsEndpoint.metric("jvm.memory.used", List.of("area:heap")).getMeasurements().get(0).getValue();
        Double diskFree = metricsEndpoint.metric("disk.free", null).getMeasurements().get(0).getValue();
        Double diskTotal = metricsEndpoint.metric("disk.total", null).getMeasurements().get(0).getValue();

        Double memoryUsage = memoryUsed/memoryCommited*100;
        Double diskUsage = diskTotal-diskFree/diskTotal*100;
        SystemMetricsDTO systemMetricsDTO = new SystemMetricsDTO(cpuUsage, processUptime, memoryUsage, diskUsage);
        return ResponseEntity.ok(systemMetricsDTO);
    }
}
