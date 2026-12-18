import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import Header from '../components/Header';
import Navigation from '../components/Navigation';
import Modal from '../components/Modal';

// 급여 관리 시스템 공통 레이아웃
export default function MainLayout() {

    // 현재 선택된 하위 메뉴 정보
    const [selectedMenu, setSelectedMenu] = useState(null);

    // 하위 메뉴 선택 처리
    const handleMenuSelect = (menu) => {

        setSelectedMenu(menu);
    };

    // 모달 닫기 및 선택된 메뉴 초기화
    const handleMenuClose = () => {

        setSelectedMenu(null);
    };

    return (
        <div className="
            flex min-h-screen w-full
            flex-col bg-slate-100
        ">

            {/* 공통 상단 헤더 */}
            <Header/>

            {/* 공통 상단 메뉴바 */}
            <Navigation
                onMenuSelect={handleMenuSelect}
            />

            {/* 페이지 콘텐츠 출력 영역 */}
            <main className="
                mx-auto w-full max-w-7xl
                flex-1 px-8 py-8
            ">

                <Outlet context={{ onMenuSelect: handleMenuSelect }}/>
            </main>

            {/* 공통 기능 실행 모달 */}
            <Modal
                isOpen={selectedMenu !== null}
                title={selectedMenu?.label ?? ''}
                onClose={handleMenuClose}
                >

                {/* 기능 화면 구현 전 임시 콘텐츠 */}
                {selectedMenu && (
                    <div className="
                        flex min-h-[500px]
                        flex-col items-center
                        justify-center
                    ">

                        <h3 className="
                            text-xl font-semibold
                            text-[#142B4A]
                        ">

                            {selectedMenu.label}
                        </h3>

                        <p className="
                            mt-3 text-sm
                            text-slate-500
                        ">
                            기능 구현 예정입니다.
                        </p>
                    </div>
                )}

            </Modal>

        </div>
    );
}