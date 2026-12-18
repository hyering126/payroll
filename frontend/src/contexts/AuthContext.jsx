import { createContext, useContext, useEffect, useState } from 'react';

import {
    login as loginApi,
    logout as logoutApi,
    getCurrentUser
} from '../api/authApi';

// 사용자 인증 정보를 공유하기 위한 Context 생성
const AuthContext = createContext(null);

// 사용자 인증 상태 관리 컴포넌트
export function AuthProvider({ children }) {

    // 현재 로그인한 사용자 정보
    const [user, setUser] = useState(null);

    // 최초 인증 상태 확인 여부
    const [loading, setLoading] = useState(true);

    // 인증 상태 확인 중 발생한 여부
    const [authError, setAuthError] = useState('');

    // 최초 실행 및 새로고침 시 로그인 상태 확인
    useEffect(() => {

        let cancelled = false;

        const checkAuth = async () => {

            try {

                // 서버에서 현재 로그인한 사용자 정보 조회
                const currentUser = await getCurrentUser();

                if (!cancelled) {
                    setUser(currentUser);
                }
            } catch (error) {
                if (!cancelled) {

                    // 로그인한 사용자 정보 초기화
                    setUser(null);

                    // 미인증 상태가 아닌 서버 오류 처리
                    if (error.response?.status !== 401) {
                        setAuthError(
                            '로그인 상태를 확인할 수 없습니다.'
                        );
                    }
                }
            } finally {

                // 인증 상태 확인 종료
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        checkAuth();

        return () => {
            cancelled = true;
        };
    }, []);

    // 로그인 처리
    const login = async (username, password) => {

        // 백엔드 로그인 API 호출
        const response = await loginApi(username, password);

        // 로그인한 사용자 정보 저장
        setUser(response.user);

        // 기존 인증 오류 초기화
        setAuthError('');

        // 로그인 응답 반환
        return response;
    };

    // 로그아웃 처리
    const logout = async ()=> {

        // 백엔드 로그아웃 API 호출
        await logoutApi();

        // 로그아웃 성공 후 사용자 정보 초기화
        setUser(null);
    };

    // 로그인 여부 확인
    const isAuthenticated = user !== null;

    // 관리자 권한 확인
    const isAdmin = user?.role === 'ADMIN';

    // 일반 사용자 권한 확인
    const isUser = user?.role === 'USER';

    // 하위 컴포넌트에서 사용할 인증 정보 제공
    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                authError,
                isAuthenticated,
                isAdmin,
                isUser,
                login,
                logout
            }}
            >
            {children}
        </AuthContext.Provider>
    );
}

// 다른 컴포넌트에서 인증 정보를 사용하기 위한 Hook
export function useAuth() {

    const context = useContext(AuthContext);

    // AuthProvider 외부에서 사용하는 경우 오류 처리
    if (context === null) {
        throw new Error(
            'useAuth는 AuthProvider 내부에서 사용해야 합니다.'
        );
    }

    return context;
}