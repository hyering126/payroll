import { UserPlus, Users, CalendarCheck, CalendarDays, Calculator,
    Wallet, Clock, CalendarPlus, ClipboardList, FileText, UserRound } from 'lucide-react';

import { getMenusByRole } from './menuConfig';

// 관리자 홈 화면 바로가기 실행
const ADMIN_SHORTCUTS = [

    {
        menuId: 'employee-register',
        description: '신규 직원 정보 등록',
        icon: UserPlus
    },
    {
        menuId: 'employee-list',
        description: '전체 직원 정보 조회',
        icon: Users
    },
    {
        menuId: 'attendance-list',
        description: '직원 출퇴근 기록 확인',
        icon: CalendarCheck
    },
    {
        menuId: 'leave-approval',
        description: '직원 휴가 신청 처리',
        icon: CalendarDays
    },
    {
        menuId: 'payroll-register',
        description: '직원 급여 계산 및 등록',
        icon: Calculator
    },
    {
        menuId: 'payroll-payment',
        description: '급여 지급 현황 관리',
        icon: Wallet
    }
];

// 일반 사용자 홈 화면 바로가기 설정
const USER_SHORTCUTS = [

    {
        menuId: 'attendance-register',
        description: '오늘 출퇴근 시간 등록',
        icon: Clock
    },
    {
        menuId: 'my-attendance',
        description: '나의 출퇴근 기록 확인',
        icon: CalendarCheck
    },
    {
        menuId: 'leave-request',
        description: '신규 휴가 신청',
        icon: CalendarPlus
    },
    {
        menuId: 'my-leave',
        description: '휴가 신청 결과 확인',
        icon: ClipboardList
    },
    {
        menuId: 'my-payslip',
        description: '월별 급여명세서 확인',
        icon: FileText
    },
    {
        menuId: 'my-profile',
        description: '나의 직원 정보 확인',
        icon: UserRound
    }
];

// 권한별 바로가기 설정
const SHORTCUT_CONFIG = {
    ADMIN: ADMIN_SHORTCUTS,
    USER: USER_SHORTCUTS
};

// 로그인 사용자 권한에 따른 바로가기 메뉴 조회
export function getHomeShortcuts(role) {

    // 등록되지 않은 권한은 빈 배열 반환
    const shortcuts = SHORTCUT_CONFIG[role] ?? [];

    // 접근 가능한 전체 하위 메뉴 조회
    const allowedMenus = getMenusByRole(role)
        .flatMap((menu) => menu.children);

    // 바로가기 설정과 실제 메뉴 정보 연결
    return shortcuts

        .map((shortcuts) => {

            // 동일한 메뉴 ID를 가진 메뉴 검색
            const menu = allowedMenus.find(
                (item) => item.id === shortcuts.menuId
            );

            // 접근할 수 없는 메뉴는 제외
            if (!menu) {
                return null;
            }

            // 메뉴 정보와 바로가기 설정 반환
            return {
                ...menu,
                description: shortcuts.description,
                icon: shortcuts.icon
            };
        })

    // 접근할 수 없는 메뉴 제거
        .filter((shortcut) => shortcut !== null);
}