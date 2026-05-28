package com.example.notes.websocket.handlers;

import com.example.notes.models.Events;
import com.example.notes.payloads.BroadcastMessage;
import com.example.notes.payloads.WebSocketMessage;
import com.example.notes.websocket.config.SubscriptionManager;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class AdminWebSocketHandler extends TextWebSocketHandler {
    private final Logger logger = LoggerFactory.getLogger(AdminWebSocketHandler.class);
    private final Map<String, WebSocketSession> sessions = new ConcurrentHashMap<>();
    @Autowired
    private SubscriptionManager subscriptionManager;

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        logger.info("RAW WS MESSAGE: {}", message.getPayload());
        ObjectMapper mapper = new ObjectMapper();
        WebSocketMessage webSocketMessage = mapper.readValue(message.getPayload(), WebSocketMessage.class);
        Events event = Events.valueOf(webSocketMessage.getEvent());
        if(webSocketMessage.getAction().equals("subscribe")){
            logger.info("subscription event received {}", webSocketMessage.getEvent());
            if(!subscriptionManager.isSubscribed(session, event)){
                subscriptionManager.subscribe(session, event);
            }
        }else{
            if(subscriptionManager.isSubscribed(session, event)){
                subscriptionManager.unsubscribe(session, event);
            }
        }
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        sessions.put(session.getId(), session);
//        logger.info("WebSocket connected: {}", session.getId());
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
        sessions.remove(session.getId());
        subscriptionManager.removeSession(session);
//        logger.info("WebSocket disconnected: {}", session.getId());
    }

    public void broadcast(BroadcastMessage broadcastMessage) throws IOException {
        ObjectMapper objectMapper = new ObjectMapper();
        String jsonMessage = objectMapper.writeValueAsString(broadcastMessage);

        for (String sessionId : subscriptionManager.getSubscribers(broadcastMessage.getEvent())) {
            WebSocketSession session = sessions.get(sessionId);
            if (session != null && session.isOpen()) {
                try {
                    session.sendMessage(new TextMessage(jsonMessage));
                } catch (IOException e) {
//                    logger.error("Failed to send to session {}", sessionId, e);
                }
            }
        }
    }

    public int getActiveConnectionCount() {
        return sessions.size();
    }
}
