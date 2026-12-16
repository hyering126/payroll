package com.example.payrollweb.controller;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

// Spring Security 보안 설정 클래스
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    // HTTP 요청에 대한 인증 및 권한 설정
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
        throws Exception {

    http.authorizeHttpRequests(auth -> auth

            // 연결 테스트 API는 인증 없이 접근 허용
            .requestMatchers(HttpMethod.GET, "/api/test").permitAll()

            // 나머지 모든 요청은 인증 필요
            .anyRequest().authenticated()
    );

    return http.build();

    }
}
