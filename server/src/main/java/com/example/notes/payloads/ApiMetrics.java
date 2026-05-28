package com.example.notes.payloads;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ApiMetrics {
    private Long timeStamp;
    private String name;
    private Double count;
    private Double totalTime;
    private Double max;
}
