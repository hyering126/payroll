import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Wallet, LogOut} from 'lucide-react';

import {useAuth} from '../contexts/AuthContext';

// 공통 상단 헤더 컴포넌트
export default function Header() {

    // 현재 로그인한 사용자 정보 및 로그아웃 함수
    const {user, isAdmin, logout} = useAuth();

    // 로그아웃 진행 상태 관리
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    // 로그아웃 오류 메시지 관리
    const [logoutError, setLogoutError] = useState('');

    // 관리지와 일반 사용자의 이름 구분
    const displayName = isAdmin
        ? user?.accountName
        : user?.employeeName;

    // 로그아웃 버튼 클릭 처리
    const handleLogout = async () => {

        // 중복 로그아웃 요청 방지
        if (isLoggingOut) {
            return;
        }

        // 기존 오류 메시지 초기화
        setLogoutError('');

        // 로그아웃 진행 상태 활성화
        setIsLoggingOut(true);

        try {

            // 백엔드 로그아웃 API 호출
            await logout();
        } catch {

            // 로그아웃 실패 메시지 표시
            setLogoutError(
                '로그아웃에 실패했습니다. 다시 시도해 주세요.'
            );
        } finally {

            // 로그아웃 진행 상태 종료
            setIsLoggingOut(false);
        }
    };

    return (
        <header className="w-full bg-[#142B4A] text-white">

            {/* 상단 헤더 영역 */}
            <div className="flex min-h-16 items-center justify-between px-8 py-4">

                {/* 시스템 제목 및 홈 화면 이동 */}
                <Link
                    to="/home"
                    className="flex items-center gap-3"
                >

                    <Wallet size={26}/>

                    <h1 className="text-xl font-bold">
                        급여 관리 시스템
                    </h1>
                </Link>

                {/* 로그인 사용자 및 로그아웃 영역 */}
                <div className="flex items-center gap-5">

                    {/* 로그인 사용자 이름 */}
                    <span className="text-sm font-medium">
                        {displayName}님
                    </span>

                    {/* 로그아웃 버튼 */}
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="flex cursor-pointer items-center gap-2 rounded-md border border-white/50 px-4 py-2 text-sm transition-colors hover:bg-white hover:text-[#142B4A] disabled:cursor-not-allowed disabled:opacity-60"
                    >

                        <LogOut size={16}/>

                        {isLoggingOut
                            ? '처리 중...'
                            : '로그아웃'
                        }
                    </button>

                </div>

            </div>

            {/* 로그아웃 오류 메시지 */}
            {logoutError && (
                <div
                    role="alert"
                    className="bg-red-50 px-8 py-3 text-right text-sm text-red-600"
                >
                    {logoutError}
                </div>
            )}
        </header>
    );
}
