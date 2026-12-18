import axiosInstance from './axiosInstance';

// CSRF 토큰 발급
export async function getCsrfToken() {

    const response = await axiosInstance.get('/auth/csrf');

    return response.data;
}

// 로그인 요청
export async function login(username, password) {

    // 로그인 요청 전 CSRF 토큰 발급
    await getCsrfToken();

    // 아이디 및 비밀번호 서버 전용
    const response = await axiosInstance.post('/auth/login', {
        username,
        password
    });

    return response.data;
}

// 현재 로그인 사용자 정보 조회
export async function getCurrentUser() {

    const response = await axiosInstance.get('/auth/me');

    return response.data;
}

// 로그아웃 요청
export async function logout() {

    // 로그아웃 요청 전 CSRF 토큰 발급
    await getCsrfToken();

    // 로그아웃 요청 전 CSRF 토큰 발급
    await getCsrfToken();

    // 서버에 로그아웃 요청
    await axiosInstance.post('/auth/logout');
}