package com.example.notes.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class LogEntry {
    private long timeStamp;
    private String level;
    private String loggerName;
    private String message;
    private String threadName;
}
