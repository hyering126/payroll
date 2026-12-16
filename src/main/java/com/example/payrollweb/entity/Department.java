package com.example.payrollweb.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// 부서 관리 테이블과 매핑되는 Entity 클래스
@Entity
@Table(name = "departments")
@Getter
@Setter
@NoArgsConstructor
public class Department {

    // 부서 고유 ID
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "department_id")
    private Long departmentId;

    // 부서명
    @Column(name = "department_name",
            nullable = false,
            unique = true,
            length = 50)
    private String departmentName;

    // 부서 사용 여부
    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    // 부서 등록 일시
    @Column(name = "created_at",
            nullable = false,
            insertable = false,
            updatable = false)
    private String createdAt;

    // 부서 정보 최종 수정 일시
    @Column(name = "updated_at",
            nullable = false,
            insertable = false,
            updatable = false)
    private LocalDateTime updateAt;
}
