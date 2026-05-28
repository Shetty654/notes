package com.example.notes.logging;

import ch.qos.logback.classic.spi.ILoggingEvent;
import ch.qos.logback.core.UnsynchronizedAppenderBase;
import com.example.notes.models.LogEntry;
import lombok.extern.java.Log;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ConcurrentLinkedQueue;

@Slf4j
@Component
public class LogbackCustomAppender extends UnsynchronizedAppenderBase<ILoggingEvent> implements SmartLifecycle {

  private final ConcurrentLinkedQueue<LogEntry> logQueue = new ConcurrentLinkedQueue<>();


  @Override
  protected void append(ILoggingEvent event) {
    if(logQueue.size()>50){
      logQueue.poll();
    }
    LogEntry logEntry = new LogEntry(event.getTimeStamp(), event.getLevel().toString(), event.getLoggerName(), event.getMessage(), event.getThreadName());
    logQueue.offer(logEntry);
  }

  public List<LogEntry> getAllLogs() {
    return new ArrayList<>(logQueue);
  }

  public int getLogCount() {
    return logQueue.size();
  }

  @Override
  public boolean isRunning() {
    return isStarted();
  }

}