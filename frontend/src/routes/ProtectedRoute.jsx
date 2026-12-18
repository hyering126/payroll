import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// 인증이 필요한 페이지의 접근 권한 처리
export default function ProtectedRoute({
                                           children,
                                           allowedRoles
                                       }) {

    // 현재 인증 상태 조회
    const {
        user,
        loading,
        isAuthenticated
    } = useAuth();

    // 로그인 상태 확인 중
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center text-slate-500">
                로그인 상태 확인 중...
            </div>
        );
}

// 로그인하지 않은 경우 로그인 화면으로 이동
if (!isAuthenticated) {
    return <Navigate to="/login" replace/>;
}

// 허용된 권한이  아닌 경우 접근 차단
if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
        <div className="flex min-h-screen items-center justify-center text-red-500">
            해당 페이지에 접근할 권한이 없습니다.
        </div>
    );
}

// 접근 권한이 있는 경우 요청한 화면 표시
return children;
}