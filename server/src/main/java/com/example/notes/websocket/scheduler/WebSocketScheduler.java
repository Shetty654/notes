package com.example.notes.websocket.scheduler;

import com.example.notes.logging.LogbackCustomAppender;
import com.example.notes.models.Events;
import com.example.notes.models.LogEntry;
import com.example.notes.payloads.*;
import com.example.notes.websocket.config.SubscriptionManager;
import com.example.notes.websocket.handlers.AdminWebSocketHandler;
import lombok.AllArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.actuate.logging.LogFileWebEndpoint;
import org.springframework.boot.micrometer.metrics.actuate.endpoint.MetricsEndpoint;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Configuration
@EnableScheduling
@AllArgsConstructor
public class WebSocketScheduler {
    private final AdminWebSocketHandler adminWebSocketHandler;
    private final MetricsEndpoint metricsEndpoint;
    private final LogFileWebEndpoint logFileWebEndpoint;
    private final LogbackCustomAppender logbackCustomAppender;
    private final SubscriptionManager subscriptionManager;
    private final Logger logger = LoggerFactory.getLogger(WebSocketScheduler.class);

    @Scheduled(fixedRate = 2000)
    public void broadcastSystemMetrics() throws IOException {
//        logger.info("broadcastSystemMetrics called, subscriber count: {}", subscriptionManager.getSubscriberCount(Events.SYSTEM_METRICS));
        if (subscriptionManager.getSubscriberCount(Events.SYSTEM_METRICS) == 0) {
            return;
        }
        BroadcastMessage broadcastMessage = new BroadcastMessage(Events.SYSTEM_METRICS, collectSystemMetrics());
//        logger.info("broadcasting message {}", broadcastMessage);
        adminWebSocketHandler.broadcast(broadcastMessage);
    }

    @Scheduled(fixedRate = 1000)
    public void broadcastLogs() throws IOException {
//        logger.info("broadcastLogs called, subscriber count: {}", subscriptionManager.getSubscriberCount(Events.SYSTEM_LOGS));
        if (subscriptionManager.getSubscriberCount(Events.SYSTEM_LOGS) == 0) {
            return;
        }
        BroadcastMessage broadcastMessage = new BroadcastMessage(Events.SYSTEM_LOGS, collectLogs());
//        logger.info("broadcasting message {}", broadcastMessage);
        adminWebSocketHandler.broadcast(broadcastMessage);
    }

    @Scheduled(fixedRate = 1000)
    public void broadcastApiMetrics() throws IOException {
//        logger.info("broadcastApiMetrics called, subscriber count: {}", subscriptionManager.getSubscriberCount(Events.API_METRICS));
        if (subscriptionManager.getSubscriberCount(Events.API_METRICS) == 0) {
            return;
        }
        BroadcastMessage broadcastMessage = new BroadcastMessage(Events.API_METRICS, collectApiMetrics());
//        logger.info("broadcasting message {}", broadcastMessage);
        adminWebSocketHandler.broadcast(broadcastMessage);
    }

    private NetworksDTO collectApiMetrics(){
        return new NetworksDTO(
                collectEndpoints().stream()
                        .map(endpoint -> {
                            Double count = metricsEndpoint.metric("http.server.requests", List.of("uri:" + endpoint))
                                    .getMeasurements().get(0).getValue();
                            Double totalTime = metricsEndpoint.metric("http.server.requests", List.of("uri:" + endpoint))
                                    .getMeasurements().get(1).getValue();
                            Double max = metricsEndpoint.metric("http.server.requests", List.of("uri:" + endpoint))
                                    .getMeasurements().get(2).getValue();

                            return new ApiMetrics(System.currentTimeMillis(), endpoint, count, totalTime, max);
                        })
                        .collect(Collectors.toList())
        );
    }

    private LogsDTO collectLogs(){
        List<LogEntry> logEntryList = logbackCustomAppender.getAllLogs();
        LogsDTO logsDTO = new LogsDTO(logEntryList);
        return logsDTO;
    }

    private List<String> collectEndpoints() {
        return metricsEndpoint.metric("http.server.requests", null)
                .getAvailableTags()
                .stream()
                .filter(availableTag -> availableTag.getTag().equals("uri"))
                .flatMap(uriTag -> uriTag.getValues().stream()
                        .filter(uri -> !uri.startsWith("/actuator"))
                        .filter(uri -> !uri.equals("UNKNOWN"))
                        .filter(uri -> !uri.equals("/**"))
                )
                .collect(Collectors.toList());
    }

    private SystemMetricsDTO collectSystemMetrics() {
        Double cpuUsage = metricsEndpoint.metric("process.cpu.usage", null).getMeasurements().get(0).getValue()*100;
        Double processUptime = metricsEndpoint.metric("process.uptime", null).getMeasurements().get(0).getValue()/3600.0;
        Double memoryCommitted = metricsEndpoint.metric("jvm.memory.committed", List.of("area:heap")).getMeasurements().get(0).getValue();
        Double memoryUsed = metricsEndpoint.metric("jvm.memory.used", List.of("area:heap")).getMeasurements().get(0).getValue();
        Double diskFree = metricsEndpoint.metric("disk.free", null).getMeasurements().get(0).getValue();
        Double diskTotal = metricsEndpoint.metric("disk.total", null).getMeasurements().get(0).getValue();

        Double memoryUsage = (memoryUsed / memoryCommitted) * 100;
        Double diskUsage = ((diskTotal - diskFree) / diskTotal) * 100;
        SystemMetricsDTO systemMetricsDTO = new SystemMetricsDTO(cpuUsage, processUptime, memoryUsage, diskUsage);
//        System.out.println(collectEndpoints().toString());
        return systemMetricsDTO;
    }
}
