import axios from 'axios';

// 백엔드 API 통신 공통 설정
const axiosInstance = axios.create({

    // 백엔드 API 기본 경로
    baseURL: '/api',

    // 요청 제한 시간 (10초)
    timeout: 10000,

    // 세션 쿠키 전송 설정
    withCredentials: true,

    // CSRF 토큰 쿠키 이름
    xsrfCookieName: 'XSRF-TOKEN',

    // CSRF 토큰 요청 헤더 이름
    xsrfHeaderName: 'X-XSRF-TOKEN',

    // JSON 데이터 전송 설정
    headers: {
        'Content-Type': 'application/json'
    }
});

export default axiosInstance;