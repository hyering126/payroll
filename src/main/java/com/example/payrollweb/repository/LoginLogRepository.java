package com.example.payrollweb.repository;

import com.example.payrollweb.entity.LoginLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

// 로그인 이력에 대한 데이터베이스 접근을 담당하는 인터페이스
@Repository
public interface LoginLogRepository
        extends JpaRepository<LoginLog, Long> {

    // 전체 로그인 이력을 최신순으로 조회
    List<LoginLog> findAllByOrderByAttemptedAtDesc();

    // 로그인 아이디별 로그인 이력 조회
    List<LoginLog> findByUsernameOrderByAttemptedAtDesc(
            String username);

    // 계정 ID별 로그인 이력 조회
    List<LoginLog> findByAccount_AccountIdOrderByAttemptedAtDesc(
            Long accountId);

    // 로그인 성공 및 실패 여부에 따른 이력 조회
    List<LoginLog> findByLoginResultOrderByAttemptedAtDesc(
            String loginResult);

    // 로그인 실패 사유별 이력 조회
    List<LoginLog> findByFailureReasonOrderByAttemptedAtDesc(
            String failureReason);

    // 특정 기간의 로그인 이력 조회
    List<LoginLog> findByAttemptedAtGreaterThanEqualAndAttemptedAtLessThanOrderByAttemptedAtDesc(
            LocalDateTime startDateTime,
            LocalDateTime endDateTime);

    // 특정 기간의 로그인 성공 및 실패 이력 조회
    List<LoginLog> findByLoginResultAndAttemptedAtGreaterThanEqualAndAttemptedAtLessThanOrderByAttemptedAtDesc(
            String loginResult,
            LocalDateTime startDateTime,
            LocalDateTime endDateTime);

    // 특정 아이디의 기간별 로그인 이력 조회
    List<LoginLog> findByUsernameAndAttemptedAtGreaterThanEqualAndAttemptedAtLessThanOrderByAttemptedAtDesc(
            String username,
            LocalDateTime startDateTime,
            LocalDateTime endDateTime);

    // 특정 IP 주소의 로그인 이력 조회
    List<LoginLog> findByIpAddressOrderByAttemptedAtDesc(
            String ipAddress);

    // 일정 시간 동안 특정 아이디의 로그인 실패 횟수 조회
    long countByUsernameAndLoginResultAndAttemptedAtGreaterThanEqual(
            String username,
            String loginResult,
            LocalDateTime startDateTime);

    // 일정 시간 동안 특정 IP 주소의 로그인 실패 횟수 조회
    long countByIpAddressAndLoginResultAndAttemptedAtGreaterThanEqual(
            String ipAddress,
            String loginResult,
            LocalDateTime startDateTime);

    // 특정 계정의 가장 최근 로그인 성공 이력 조회
    Optional<LoginLog> findFirstByAccount_AccountIdAndLoginResultOrderByAttemptedAtDescLoginLogIdDesc(
            Long accountId,
            String loginResult);
}