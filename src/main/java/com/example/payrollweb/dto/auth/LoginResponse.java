package com.example.payrollweb.dto.auth;

import lombok.Getter;
import lombok.AllArgsConstructor;

// 로그인에 성공한 사용자의 정보를 전달하는 DTO 클래스
@Getter
@AllArgsConstructor
public class LoginResponse {

    // 로그인 성공 메시지
    private final String message;

    // 로그인에 성공한 사용자 정보
    private final LoginUserResponse user;
}
