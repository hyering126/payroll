import {Routes, Route, Navigate} from 'react-router-dom';

import {useAuth} from './contexts/AuthContext';

import LoginPage from './pages/auth/LoginPage';
import HomePage from './pages/home/HomePage';

import ProtectedRoute from './routes/ProtectedRoute';
import MainLayout from './layouts/MainLayout';

// 애플리케이션 최상위 컴포넌트
export default function App() {

    // 로그인 상태 조회
    const {
        loading,
        isAuthenticated
    } = useAuth();

    // 최초 로그인 상태 확인 중
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center text-slate-500">
                로그인 상태 확인 중...
            </div>
        );
    }

    return (
        <Routes>

            {/* 최초 접속 페이지 */}
            <Route
                path="/"
                element={
                    <Navigate
                        to={isAuthenticated ? '/home' : '/login'}
                        replace
                    />
                }
            />

            {/* 로그인 페이지 */}
            <Route
                path="/login"
                element={
                    isAuthenticated
                        ? <Navigate to="/home" replace/>
                        : <LoginPage/>
                }
            />

            {/* 인증이 필요한 공통 레이아웃 */}
            <Route
                element={
                    <ProtectedRoute allowedRoles={['ADMIN', 'USER']}>
                        <MainLayout/>
                    </ProtectedRoute>
                }
            >
                {/* 메인 홈 화면 */}
                <Route
                    path="/home"
                    element={<HomePage/>}
                />
            </Route>

            {/* 존재하지 않는 주소 접근 처리 */}
            <Route
                path="*"
                element={<Navigate to="/" replace/>}
            />

        </Routes>
    );
}