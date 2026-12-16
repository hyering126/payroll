package com.example.payrollweb.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// 로그인 이력 관리 테이블과 매핑되는 Entity 클래스
@Entity
@Table(name = "login_logs")
@Getter
@Setter
@NoArgsConstructor
public class LoginLog {

    // 로그인 이력 고유 ID
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "login_log_id")
    private Long loginLogId;

    // 로그인 대상 계정 정보
    @ManyToOne(fetch = FetchType.LAZY, optional = true)
    @JoinColumn(name = "account_id", nullable = true)
    private Account account;

    // 로그인 사도 아이디
    @Column(name = "username",
            nullable = false,
            length = 50)
    private String username;

    // 로그인 시도 당시 계정 권한
    @Column(name = "role", length = 20)
    private String role;

    // 로그인 성공 및 실패 여부
    // SUCCESS 성공 / FAILURE 실패
    @Column(name = "login_result",
            nullable = false,
            length = 20)
    private String loginResult;

    // 로그인  실패 사유 코드
    @Column(name = "failure_reason", length = 50)
    private String failureReason;

    //로그인 시도 IP 주소
    @Column(name = "ip_address", length = 45)
    private String ipAddress;

    // 브라우저 및 접속 환경 정보
    @Column(name = "user_agent", length = 1000)
    private String userAgent;

    // 로그인 시도 일시
    @Column(name = "attempted_at",
            nullable = false,
            insertable = false,
            updatable = false)
    private LocalDateTime attemptedAt;
}
