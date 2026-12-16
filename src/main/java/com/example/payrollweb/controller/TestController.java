package com.example.payrollweb.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

// 프론트엔드와 백엔드의 API 통신을 테스트하는 클래스

@RestController
@RequestMapping("/api")
public class TestController {

    // 백엔드 연결 테스트 API
    @GetMapping("/test")
    public Map<String, String> test() {

        // 프론트엔드에 JSON 형식으로 응답 반환
        return Map.of(
                "status", "success",
                "message", "백엔드 연결 성공"
        );
    }
}