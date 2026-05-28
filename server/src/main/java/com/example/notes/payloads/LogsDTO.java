package com.example.notes.payloads;

import com.example.notes.models.LogEntry;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public class LogsDTO {
    private List<LogEntry> logEntryList;
}
