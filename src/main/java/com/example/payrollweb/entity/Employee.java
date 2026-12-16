package com.example.payrollweb.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

// 직원 관리 테이블과 매핑되는 Entity 클래스
@Entity
@Table(name = "employees")
@Getter
@Setter
@NoArgsConstructor
public class Employee {

    // 직원 고유 ID
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "employee_id")
    private Long employeeId;

    // 사원 코드
    @Column(name = "employee_code",
            nullable = false,
            unique = true,
            length = 20)
    private String employeeCode;

    // 직원 설명
    @Column(name = "employee_name",
            nullable = false,
            length = 50)
    private String employeeName;

    // 소속 부서
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "department_id", nullable = false)
    private Department department;

    // 직위
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "position_id", nullable = false)
    private Position position;

    // 입사일
    @Column(name = "hire_date", nullable = false)
    private LocalDate hireDate;

    // 퇴사일
    @Column(name = "resignation_date")
    private LocalDate resignationDate;

    // 재직 상태 (ACTIVE 재직 / INACTIVE 퇴사)
    @Column(name = "employment_status",
            nullable = false,
            length = 20)
    private String employmentStatus = "ACTIVE";

    // 생년월일
    @Column(name = "birth_date", nullable = false)
    private LocalDate birthDate;

    // 주민등록번호 뒷자리 첫 번째 숫자
    @Column(name = "Resident_gender_code",
            nullable = false,
            length = 1,
            columnDefinition = "CHAR(1)")
    private String residentGenderCode;

    // 전화번호
    @Column(name = "phone",
            nullable = false,
            length = 13)
    private String phone;

    // 최초 등록 일시
    @Column(name = "created_at",
            nullable = false,
            insertable = false,
            updatable = false)
    private LocalDateTime createAt;

    // 마지막 수정 일시
    @Column(name = "updated_at",
            nullable = false,
            insertable = false,
            updatable = false)
    private LocalDateTime updateAt;
}
