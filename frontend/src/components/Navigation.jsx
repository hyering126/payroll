import {useState} from 'react';

import {useAuth} from '../contexts/AuthContext';
import {getMenusByRole} from '../constants/menuConfig';

// 공통 상단 메뉴바 컴포넌트
export default function Navigation({onMenuSelect}) {

    // 현재 로그인한 사용자 정보 조회
    const { user } = useAuth();

    // 전체 하위 메뉴 표시 여부 관리
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // 로그인한 사용자 권한에 맞는 메뉴 조회
    const menus = getMenusByRole(user?.role);

    // 하위 메뉴 클릭 처리
    const handleMenuClick = (menu) => {

        // 전체 하위 메뉴 숨기기
        setIsMenuOpen(false);

        // 선택한 메뉴 정보를 상위 컴포넌트로 전달
        onMenuSelect?.(menu);
    };

    return (
        <nav
            aria-label="주 메뉴"
            className="relative z-40 w-full border-b border-slate-200 bg-white"
            onMouseLeave={() => setIsMenuOpen(false)}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsMenuOpen(false);
                }
            }}

            onKeyDown={(event) => {
                if (event.key === "Escape") {
                    setIsMenuOpen(false);
                }
            }}
        >

            {/* 상위 메뉴 영역 */}
            <div className="mx-auto flex w-full max-w-7xl px-8">

                {menus.map((menu) => (

                    <div
                        key={menu.id}
                        className="min-w-0 flex-1"
                    >

                        <button
                            type="button"
                            onMouseEnter={() => setIsMenuOpen(true)}
                            onFocus={() => setIsMenuOpen(true)}
                            onClick={() => setIsMenuOpen(true)}
                            aria-expanded={isMenuOpen}
                            aria-controls="navigation-submenus"
                            className="h-14 w-full cursor-pointer text-center text-base font-semibold text-[#142B4A] transition-colors hover:bg-slate-50 hover:text-[#2563EB]"
                        >

                            {menu.label}
                        </button>

                    </div>

                ))}
            </div>

            {/* 전체 하위 메뉴 영역 */}
            {isMenuOpen && (

                <div
                    id="navigation-submenus"
                    className="absolute top-full left-0 w-full border-t border-slate-200 bg-white shadow-md"
                    >

                    <div className="mx-auto flex w-full max-w-7xl px-8 py-5">

                        {menus.map((menu) => (

                        <div
                            key={menu.id}
                            className="min-w-0 flex-1 px-2"
                            >

                            {/* 상위 메뉴별 하위 메뉴 목록 */}
                            <ul className="space-y-2">

                                {menu.children.map((child) => (

                                    <li key={child.id}>

                                        <button
                                            type="button"
                                            onClick={() => handleMenuClick(child)}
                                            className="w-full cursor-pointer rounded-md px-2 text-center text-sm font-normal text-slate-600 transition-colors hover:font-semibold hover:text-[#142B4A]"
                                            >
                                            {child.label}

                                        </button>

                                    </li>
                                ))}

                            </ul>

                        </div>
                        ))}

                    </div>

                </div>
            )}

        </nav>
    );
}