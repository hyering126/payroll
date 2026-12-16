package com.example.payrollweb.repository;

import com.example.payrollweb.entity.Position;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

// 직위 정보에 대한 데이터베이스 접근을 담당하는 인터페이스
@Repository
public interface PositionRepository
        extends JpaRepository<Position, Long> {

    // 직위명으로 직위 정보 조회
    Optional<Position> findByPositionName(String positionName);

    // 직위명 중복 여부 확인
    boolean existsByPositionName(String positionName);

    // 사용 중인 직위 목록을 직위명 오름차순으로 조회
    List<Position> findByIsActiveTrueOrderByPositionNameAsc();

    // 전체 직위 목록을 직위명 오름차순으로 조회
    List<Position> findAllByOrderByPositionNameAsc();
}