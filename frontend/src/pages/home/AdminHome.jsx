import { Users, Clock, CalendarDays, Wallet } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getHomeShortcuts } from '../../constants/homeConfig';

import StatusCard from './components/StatusCard';
import ShortcutCard from './components/ShortcutCard';

// 관리자 전용 홈 화면 컴포넌트
export default function AdminHome({ onMenuSelect }) {

    // 현재 로그인한 관리자 정보 조회
    const { user } = useAuth();

    // 관리자 이름 조회
    const displayName = user?.employeeName ?? '관리자';

    // 관리자 권한에 맞는 업무 바로가 메뉴 조회
    const shortcuts = getHomeShortcuts(user?.role);

    // 관리자 주요 현황 데이터
    // 실제 데이터베이스 연동 전까지 null로 설정
    const statusCards = [
        {
            id: 'active-employees',
            title: '재직 직원',
            value: null,
            unit: '명',
            description: '현재 재직 중인 직원',
            icon: Users
        },
        {
            id: 'today-attendance',
            title: '오늘 출근',
            value: null,
            unit: '명',
            description: '오늘 출근한 직원',
            icon: Clock
        },
        {
            id: 'pending-leave',
            title: '휴가 승인 대기',
            value: null,
            unit: '건',
            description: '처리 대기 중인 휴가 신청',
            icon: CalendarDays
        },
        {
            id: 'unpaid-payroll',
            title: '미지급 급여',
            value: null,
            unit: '건',
            description: '지급 대기 중인 급여',
            icon: Wallet
        }
    ];

    return (
        <div className="w-full space-y-8">

            {/* 관리자 환영 문구 영역 */}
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
                    급여 관리 시스템의 주요 업무를 확인하세요.
                </p>

            </section>

            {/* 관리자 주요 현황 영역 */}
            <section>

                <h2 className="
                    mb-4 text-lg font-semibold
                    text-[#142B4A]
                ">
                    주요 현황
                </h2>

                {/* 공통 현황 카드 출력 */}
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

            {/* 관리자 업무 바로가기 영역 */}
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

                    {shortcuts.map((shortcuts) => (

                        <ShortcutCard
                            key={shortcuts.id}
                            title={shortcuts.label}
                            description={shortcuts.description}
                            icon={shortcuts.icon}
                            onClick={() => onMenuSelect?.(shortcuts)}
                        />

                    ))}
                </div>

            </section>

        </div>
    );
}