package com.example.notes.payloads;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public class NetworksDTO {
    List<ApiMetrics> apiMetricsList;
}
