package com.example.notes.websocket.config;

import com.example.notes.websocket.handlers.AdminWebSocketHandler;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
public class WebSocketConfiguration implements WebSocketConfigurer {

    @Autowired
    private AdminWebSocketHandler systemMetricsHandler;

    @Autowired
    private CustomHandshakeInterceptor customHandshakeInterceptor;

    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
        registry.addHandler(systemMetricsHandler, "/ws/admin")
                .addInterceptors(customHandshakeInterceptor)
                .setAllowedOrigins("http://localhost:5173");
    }
}
