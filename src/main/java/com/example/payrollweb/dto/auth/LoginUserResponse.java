package com.example.payrollweb.dto.auth;

import lombok.Getter;
import lombok.AllArgsConstructor;

// 로그인에 성공한 사용자의 정보를 전달하는 DTO 클래스
@Getter
@AllArgsConstructor
public class LoginUserResponse {

    // 로그인 계정 고유 ID
    private final Long accountId;

    // 직원 고유 ID
    private final Long employeeId;

    // 사원 코드
    private final String employeeCode;

    // 직원 이름
    private final String employeeName;

    // 로그인 아이디
    private final String username;

    // 로그인 권한 (ADMIN / USER)
    private final String role;

    // 부서명
    private final String departmentName;

    // 직위명
    private final String positionName;
}
