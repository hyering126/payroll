package com.example.payrollweb.repository;

import com.example.payrollweb.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

// 직원 정보에 대한 데이터베이스 접근을 담당하는 인터페이스
@Repository
public interface EmployeeRepository
        extends JpaRepository<Employee, Long> {

    // 사원 코드로 직원 정보 조회
    Optional<Employee> findByEmployeeCode(String employeeCode);

    // 사원 코드 중복 여부 확인
    boolean existsByEmployeeCode(String employeeCode);

    // 직원명으로 직원 정보 조회
    List<Employee> findByEmployeeName(String employeeName);

    // 직원명에 검색어가 포함된 직원 목록 조회
    List<Employee> findByEmployeeNameContainingOrderByEmployeeNameAsc(
            String employeeName);

    // 전체 직원 목록을 직원명 오름차순으로 조회
    List<Employee> findAllByOrderByEmployeeNameAsc();

    // 재직 상태에 따른 직원 목록 조회
    List<Employee> findByEmploymentStatusOrderByEmployeeNameAsc(
            String employmentStatus);

    // 재직 상태와 직원명을 기준으로 직원 검색
    List<Employee> findByEmploymentStatusAndEmployeeNameContainingOrderByEmployeeNameAsc(
            String employmentStatus,
            String employeeName);

    // 부서별 직원 목록 조회
    List<Employee> findByDepartment_DepartmentIdOrderByEmployeeNameAsc(
            Long departmentId);

    // 직위별 직원 목록 조회
    List<Employee> findByPosition_PositionIdOrderByEmployeeNameAsc(
            Long positionId);

    // 재직 상태와 부서를 기준으로 직원 목록 조회
    List<Employee> findByEmploymentStatusAndDepartment_DepartmentIdOrderByEmployeeNameAsc(
            String employmentStatus,
            Long departmentId);

    // 재직 상태별 직원 수 조회
    long countByEmploymentStatus(String employmentStatus);

    // 퇴사일이 도래한 재직자 목록 조회
    List<Employee> findByEmploymentStatusAndResignationDateLessThanEqual(
            String employmentStatus,
            LocalDate resignationDate);
}