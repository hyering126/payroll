package com.example.payrollweb.repository;

import com.example.payrollweb.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

// 로그인 계정 정보에 대한 데이터베이스 접근을 담당하는 인터페이스
@Repository
public interface AccountRepository
        extends JpaRepository<Account, Long> {

    // 로그인 아이디로 계정 정보 조회
    Optional<Account> findByUsername(String username);

    // 로그인 아이디 중복 여부 확인
    boolean existsByUsername(String username);

    // 직원 ID로 로그인 계정 정보 조회
    Optional<Account> findByEmployee_EmployeeId(Long employeeId);

    // 해당 직원의 로그인 계정 존재 여부 확인
    boolean existsByEmployee_EmployeeId(Long employeeId);

    // 전체 로그인 계정을 아이디 오름차순으로 조회
    List<Account> findAllByOrderByUsernameAsc();

    // 활성화된 로그인 계정 목록 조회
    List<Account> findByIsActiveTrueOrderByUsernameAsc();

    // 비활성화된 로그인 계정 목록 조회
    List<Account> findByIsActiveFalseOrderByUsernameAsc();

    // 로그인 권한별 계정 목록 조회
    List<Account> findByRoleOrderByUsernameAsc(String role);

    // 로그인 권한과 활성화 여부를 기준으로 계정 목록 조회
    List<Account> findByRoleAndIsActiveOrderByUsernameAsc(
            String role,
            Boolean isActive);

    // 특정 로그인 권한을 가진 계정의 존재 여부 확인
    boolean existsByRole(String role);

    // 특정 로그인 권한을 가진 활성화 계정의 수 조회
    long countByRoleAndIsActiveTrue(String role);
}