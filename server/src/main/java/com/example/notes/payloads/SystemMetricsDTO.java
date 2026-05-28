package com.example.notes.payloads;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class SystemMetricsDTO {
    private Double cpuUsage;
    private Double processUptime;
    private Double memoryUsage;
    private Double diskUsage;
}
