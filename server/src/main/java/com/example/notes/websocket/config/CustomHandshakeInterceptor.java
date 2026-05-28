package com.example.notes.websocket.config;

import com.example.notes.security.jwt.JwtUtils;
import com.example.notes.services.EphemeralTokenStore;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.Cookie;
import lombok.AllArgsConstructor;
import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.server.ServerHttpRequest;
import org.springframework.http.server.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.WebSocketHandler;
import org.springframework.web.socket.server.HandshakeInterceptor;

import java.util.List;
import java.util.Map;

@Component
public class CustomHandshakeInterceptor implements HandshakeInterceptor {
    @Autowired
    private JwtUtils jwtUtils;
    @Autowired
    private EphemeralTokenStore ephemeralTokenStore;

    @Override
    public boolean beforeHandshake(ServerHttpRequest request, ServerHttpResponse response, WebSocketHandler wsHandler, Map<String, Object> attributes) throws Exception {
        String token = null;
        String query = request.getURI().getQuery();
        
        if (query == null) return false;

        for(String param:query.split("&")){
            String[] parts = param.split("=");
            if(parts[0].equals("token")){
                token = parts[1];
                break;
            }
        }
        if (token == null) return false;
        return ephemeralTokenStore.validate(token);
    }


    @Override
    public void afterHandshake(ServerHttpRequest request, ServerHttpResponse response, WebSocketHandler wsHandler, @Nullable Exception exception) {

    }
}
