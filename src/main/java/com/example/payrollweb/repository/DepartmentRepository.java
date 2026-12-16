package com.example.payrollweb.repository;

import com.example.payrollweb.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

// 부서 정보에 대한 데이터베이스 접근을 담당하는 인터페이스
@Repository
public interface DepartmentRepository
        extends JpaRepository<Department, Long> {

    // 부서명으로 부서 정보 조회
    Optional<Department> findByDepartmentName(String departmentName);

    // 부서명 중복 여부 확인
    boolean existsByDepartmentName(String departmentName);

    // 사용 중인 부서 목록을 부서명 오름차순으로 조회
    List<Department> findByIsActiveTrueOrderByDepartmentNameAsc();

    // 전체 부서 목록을 부서명 오름차순으로 조회
    List<Department> findAllByOrderByDepartmentNameAsc();
}