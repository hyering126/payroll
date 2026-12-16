package com.example.payrollweb.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// 로그인 계정 관리 테이블과 매핑되는 Entity 클래스
@Entity
@Table(name = "accounts")
@Getter
@Setter
@NoArgsConstructor
public class Account {

    // 계정 고유 ID
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "account_id")
    private Long accountId;

    // 로그인 계정과 직원 정보의 일대일 관계
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "employee_id", nullable = false, unique = true)
    private Employee employee;

    // 로그인 아이디
    @Column(name = "username", nullable = false, unique = true, length = 50)
    private String username;

    // 암호화된 비밀번호 해시
    @Column(name = "password_hash", nullable = false, length = 255)
    private String passwordHash;

    // 로그인 권한
    // ADMIN: 관리자 / USER: 사용자
    @Column(name = "role", nullable = false, length = 20)
    private String role = "USER";

    // 계정 활성화 여부
    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    // 마지막 로그인 일시
    @Column(name = "last_login_at")
    private LocalDateTime lastLoginAt;

    // 비밀번호 변경 일시
    @Column(name = "password_changed_at", nullable = false)
    private LocalDateTime passwordChangedAt = LocalDateTime.now();

    // 최초 계정 등록 일시
    @Column(name = "created_at", nullable = false,
            insertable = false, updatable = false)
    private LocalDateTime createdAt;

    // 마지막 계정 수정 일시
    @Column(name = "updated_at", nullable = false,
            insertable = false, updatable = false)
    private LocalDateTime updatedAt;
}