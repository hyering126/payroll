package com.example.payrollweb.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// 직위 관리 테이블과 매핑되는 Entity 클래스
@Entity
@Table(name = "positions")
@Getter
@Setter
@NoArgsConstructor
public class Position {

    // 직위 고유 ID
    @Id@GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "position_id")
    private Long positionId;

    // 직위명
    @Column(name = "position_name",
            nullable = false,
            unique = true,
            length = 50)
    private String positionName;

    // 직위 사용 여부
    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    // 최초 등록 일시
    @Column(name = "created_at",
            nullable = false,
            insertable = false,
            updatable = false)
    private LocalDateTime createdAt;

    // 마지막 수정 일시
    @Column(name = "update_at",
            nullable = false,
            insertable = false,
            updatable = false)
    private LocalDateTime updateAt;
}
