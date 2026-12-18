import { LogIn, LogOut, CalendarDays, Wallet } from 'lucide-react';

import {useAuth} from '../../contexts/AuthContext';
import {getHomeShortcuts} from '../../constants/homeConfig';

import StatusCard from './components/StatusCard';
import ShortcutCard from './components/ShortcutCard';

// 일반 사용자 전용 홈 화면 컴포넌트
export default function UserHome({onMenuSelect}) {

    // 현재 로그인한 사용자 정보 조회
    const { user } = useAuth();

    // 로그인한 직원 이름 조회
    const displayName = user?.employeeName ?? '사용자';

    // 사용자 권한에 맞는 바로가기 메뉴 조회
    const shortcuts = getHomeShortcuts(user?.role);

    // 사용자 개인 현황 데이터
    // 실제 데이터베이스 연동 전까지 null로 설정
    const statusCards = [
        {
            id: 'today-clock-in',
            title: '오늘 출근 시간',
            value: null,
            description: '오늘 등록한 출근 시간',
            icon: LogIn
        },
        {
            id: 'today-clock-out',
            title: '오늘 퇴근 시간',
            value: null,
            description: '오늘 등록한 퇴근 시간',
            icon: LogOut
        },
        {
            id: 'remaining-annual-leave',
            title: '잔여 연차',
            value: null,
            unit: '일',
            description: '사용 가능한 연차 일수',
            icon: CalendarDays
        },
        {
            id: 'latest-payroll-status',
            title: '최근 급여 상태',
            value: null,
            description: '최근 급여 지급 상태',
            icon: Wallet
        }
    ];

    return (
        <div className="w-full space-y-8">

            {/* 사용자 환영 문구 영역 */}
            <section className="
                rounded-xl border border-slate-200
                bg-white p-8
            ">
                <h1 className="
                    text-2xl font-bold
                    text-[#142B4A]
                ">
                    {displayName}님, 환영합니다.
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    본인의 근태, 휴가 및 급여 정보를 확인하세요.
                </p>

            </section>

            {/* 사용자 개인 현황 영역 */}
            <section>

                <h2 className="
                mb-4 text-lg font-semibold
                text-[#142B4A]
                ">
                    나의 현황
                </h2>

                {/* 공통 현황 카드 출력*/}
                <div className="
                    grid grid-cols-1 gap-4
                    sm:grid-cols-2
                    lg:grid-cols-4
                ">

                    {statusCards.map((status) => (

                        <StatusCard
                            key={status.id}
                            title={status.title}
                            value={status.value}
                            unit={status.unit}
                            description={status.description}
                            icon={status.icon}
                        />
                    ))}

                </div>

            </section>

            {/* 사용자 업무 바로가기 영역 */}
            <section>

                <h2 className="
                mb-4 text-lg font-semibold
                text-[#142B4A]
                ">
                    업무 바로가기
                </h2>

                {/* 공통 바로가기 카드 출력 */}
                <div className="
                grid grid-cols-1 gap-4
                sm:grid-cols-2
                lg:grid-cols-3
                ">
                    {shortcuts.map((shortcut) => (

                        <ShortcutCard
                        key={shortcut.id}
                        title={shortcut.label}
                        description={shortcut.description}
                        icon={shortcut.icon}
                        onClick={() => onMenuSelect?.(shortcut)}
                        />

                    ))}

                </div>

            </section>

        </div>
    );
}