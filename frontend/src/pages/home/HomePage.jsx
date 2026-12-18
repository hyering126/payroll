import { useOutletContext } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

import AdminHome from "./AdminHome";
import UserHome from "./UserHome";

// 로그인 권한에 따른 홈 하면 출력
export default function HomePage() {

    // 현재 로그인한 사용자 정보 및 권한 조회
    const { user, isAdmin, isUser } = useAuth();

    // MainLayout에서 전달한 메뉴 선택 함수 조회
    const { onMenuSelect } = useOutletContext();

    // 로그인 사용자 정보가 없는 경우
    if (!user) {
        return null;
    }

    // 관리자 전용 홈 화면 출력
    if (isAdmin) {
        return <AdminHome onMenuSelect={onMenuSelect} />;
    }

    // 일반 사용자 전용 홈 화면 출력
    if (isUser) {
        return <UserHome onMenuSelect={onMenuSelect} />;
    }

    // 허용되지 않은 권한에 대한 예외 처리
    return (
        <section className="
            rounded-xl border border-slate-200
            bg-white p-8 text-center
        ">

            <h1 className="text-xl font-semibold text-red-600">
                접근 권한이 없습니다.
            </h1>

            <p className="mt-2 text-sm text-slate-500">
                해당 계정의 접근 권한을 확인해 주세요.
            </p>

        </section>
    );
}