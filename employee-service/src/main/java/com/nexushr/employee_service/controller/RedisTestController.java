package com.nexushr.employee_service.controller;

import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/redis")
public class RedisTestController {

    private final RedisTemplate<String, Object> redisTemplate;

    public RedisTestController(RedisTemplate<String, Object> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    @PostMapping("/set")
    public String setValue(
            @RequestParam String key,
            @RequestParam String value) {

        redisTemplate.opsForValue().set(key, value);

        return "Value saved successfully";
    }

    @GetMapping("/get")
    public String getValue(@RequestParam String key) {

        Object value = redisTemplate.opsForValue().get(key);

        return value != null ? value.toString() : "Key not found";
    }
}