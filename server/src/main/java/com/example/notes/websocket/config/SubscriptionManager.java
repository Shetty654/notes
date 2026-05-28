package com.example.notes.websocket.config;

import com.example.notes.models.Events;
import org.hibernate.Session;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.WebSocketSession;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collector;

@Component
public class SubscriptionManager {
    private final Map<String, Set<Events>> subscriptions = new ConcurrentHashMap<>();

    public void subscribe(WebSocketSession session, Events event) {
        String sessionId = session.getId();

        subscriptions.computeIfAbsent(sessionId, k -> ConcurrentHashMap.newKeySet()).add(event);
    }

    public void unsubscribe(WebSocketSession session, Events event) {
        String sessionId = session.getId();
        Set<Events> events = subscriptions.get(sessionId);

        if (events != null) {
            events.remove(event);
        }
    }

    public boolean isSubscribed(WebSocketSession session, Events event) {
        String sessionId = session.getId();
        Set<Events> events = subscriptions.get(sessionId);

        return events != null && events.contains(event);
    }

    public List<Events> getSubscriptions(WebSocketSession session) {
        String sessionId = session.getId();
        Set<Events> events = subscriptions.get(sessionId);

        return events != null ? new ArrayList<>(events) : Collections.emptyList();
    }

    public Set<String> getSubscribers(Events event) {
        Set<String> subscribers = ConcurrentHashMap.newKeySet();

        subscriptions.forEach((sessionId, events) -> {
            if (events.contains(event)) {
                subscribers.add(sessionId);
            }
        });

        return subscribers;
    }

    public void removeSession(WebSocketSession session) {
        subscriptions.remove(session.getId());
    }

    public int getSubscriberCount(Events event) {
        return (int) subscriptions.values().stream()
                .filter(events -> events.contains(event))
                .count();
    }
}