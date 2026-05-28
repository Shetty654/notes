package com.example.notes.services;

import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Component
@EnableScheduling
public class EphemeralTokenStore {
    private ConcurrentHashMap<String, Long> tokenList = new ConcurrentHashMap<>();

    public String generateToken(){
        String token = UUID.randomUUID().toString();
        tokenList.put(token, System.currentTimeMillis()+10000);
        return token;
    }

    public boolean validate(String token){
        Long expiresAt = tokenList.remove(token);
        return System.currentTimeMillis()<expiresAt;
    }

    @Scheduled(fixedRate = 20000)
    public void cleanup() {
        tokenList.forEach((token, expiresAt)->{
            if(System.currentTimeMillis()>expiresAt){
                tokenList.remove(token);
            }
        });
    }
}
