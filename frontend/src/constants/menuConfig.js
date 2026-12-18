// 급여 관리 시스템 상단 메뉴 설정
export const MENU_CONFIG = [

    // 직원 관리
    {
        id: 'employee',
        label: "직원 관리",
        children: [
            {
                id: 'employee-register',
                label: '직원 등록',
                roles: ['ADMIN']
            },
            {
                id: 'employee-list',
                label: '직원 목록',
                roles: ['ADMIN']
            },
            {
                id: 'employee-update',
                label: '직원 정보 수정 및 퇴사 관리',
                roles: ['ADMIN']
            }
        ]
    },

    // 계정 관리
    {
        id: 'account',
        label: '계정 관리',
        children: [
            {
                id: 'account-register',
                label: '계정 등록',
                roles: ['ADMIN']
            },
            {
                id: 'account-list',
                label: '계정 관리',
                roles: ['ADMIN']
            },
            {
                id: 'account-password-reset',
                label: '비밀번호 재설정',
                roles: ['ADMIN']
            },
            {
                id: 'login-log',
                label: '로그인 이력',
                roles: ['ADMIN']
            }
        ]
    },

    // 근태 관리
    {
        id: 'attendance',
        label: '근태 관리',
        children: [
            {
                id: 'attendance-register',
                label: '출퇴근 등록',
                roles: ['USER']
            },
            {
                id: 'my-attendance',
                label: '내 근태 조회',
                roles: ['USER']
            },
            {
                id: 'attendance-list',
                label: '직원 근태 조회',
                roles: ['ADMIN']
            },
            {
                id: 'attendance-update',
                label: '근태 수정',
                roles: ['ADMIN']
            },
            {
                id: 'work-schedule',
                label: '근무 일정 관리',
                roles: ['ADMIN']
            },
            {
                id: 'holiday',
                label: '휴무일 관리',
                roles: ['ADMIN']
            }
        ]
    },

    // 휴가 관리
    {
        id: 'leave',
        label: '휴가 관리',
        children: [
            {
                id: 'leave-request',
                label: '휴가 신청',
                roles: ['USER']
            },
            {
                id: 'my-leave',
                label: '내 휴가 신청 내역',
                roles: ['USER']
            },
            {
                id: 'my-leave-balance',
                label: '내 휴가 잔여일수',
                roles: ['USER']
            },
            {
              id: 'leave-approval',
              label: "휴가 승인 관리",
              roles: ['ADMIN']
            },
            {
                id: 'leave-balance',
                label: '휴가 잔여일수 관리',
                roles: ['ADMIN']
            }
        ]
    },

    // 급여 관리
    {
        id: 'payroll',
        label: '급여 관리',
        children: [
            {
                id: 'hourly-wage',
                label: '시급 관리',
                roles: ['ADMIN']
            },
            {
                id: 'deduction-rule',
                label: '공제율 관리',
                roles: ['ADMIN']
            },
            {
                id: 'payroll-register',
                label: '급여 등록',
                roles: ['ADMIN']
            },
            {
                id: 'payroll-update',
                label: '급여 수정',
                roles: ['ADMIN']
            },
            {
                id: 'payroll-payment',
                label: '급여 지급 관리',
                roles: ['ADMIN']
            }
        ]
    },

    // 급여명세서
    {
        id: 'payslip',
        label: '급여명세서',
        children: [
            {
                id: 'payslip-list',
                label: '직원 급여명세서 조회',
                roles: ['ADMIN']
            },
            {
                id: 'my-payslip',
                label: '내 급여명세서 조회',
                roles: ['USER']
            }
        ]
    },

    // 내 정보
    {
        id: 'profile',
        label: '내 정보',
        children: [
            {
                id: 'my-profile',
                label: '내 정보 조회',
                roles: ['ADMIN', 'USER']
            },
            {
                id: 'change-password',
                label: '비밀번호 변경',
                roles: ['ADMIN', 'USER']
            }
        ]
    }
];

// 로그인 사용자 권한에 따른 메뉴 조회
export function getMenusByRole(role) {

    return MENU_CONFIG

        // 각 상위 메뉴에서 접근 가능한 하위 메뉴만 조회
        .map((menu) => ({
            ...menu,

            children: menu.children.filter(
                (child) => child.roles.includes(role)
            )
        }))

        // 접근 가능한 하위 메뉴가 없는 상위 메뉴 제거
        .filter((menu) => menu.children.length > 0);
}

