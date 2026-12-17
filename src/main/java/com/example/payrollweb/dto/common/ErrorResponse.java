package com.example.payrollweb.dto.common;

import lombok.Getter;

import java.time.LocalDateTime;
import java.util.Map;

// 오류 정보를 전달하는 공통 응답 DTO 클래스
@Getter
public class ErrorResponse {

    // HTTP 상태 코드
    private final int status;

    // 오류 식별 코드
    private final String code;

    // 오류 메시지
    private final String message;

    // 항목별 유효성 검증 오류 메시지
    private final Map<String, String> fieldErrors;

    // 오류 응답 생성 일시
    private final LocalDateTime timestamp;

    // 일반 오류 응답 생성자
    public ErrorResponse(
            int status,
            String code,
            String message) {

        this(status, code, message, Map.of());
    }

    // 항목별 유효성 검증 오류 응답 생성자
    public ErrorResponse(
            int status,
            String code,
            String message,
            Map<String, String> fieldErrors) {

        this.status = status;
        this.code = code;
        this.message = message;
        this.fieldErrors = fieldErrors == null
                ? Map.of()
                : Map.copyOf(fieldErrors);
        this.timestamp = LocalDateTime.now();
    }
}
