package com.example.payrollweb.dto.auth;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

// 로그인 요청 데이터를 전달받는 DTO 클래스
@Getter
@Setter
@NoArgsConstructor
public class LoginRequest {

    // 로그인 아이디
    @NotBlank (message = "아이디를 입력해 주세요.")
    @Size(max = 50, message = "아이디는 50자 이하로 입력해 주세요.")
    @Pattern(
            regexp = "^[a-zA-Z][a-zA-Z0-9]*$",
            message = "아이디는 영문으로 시작하고 영문과 숫자만 입력할 수 있습니다."
    )
    private String username;

    // 로그인 비밀번호
    @NotBlank(message = "비밀번호를 입력해 주세요.")
    @Size(max = 72, message = "비밀번호는 72자 이하로 입력해 주세요.")
    @Pattern(
            regexp = "^[a-zA-Z0-9]+$",
            message = "비밀번호는 영문과 숫자만 입력할 수 있습니다."
    )
    private String password;
}
