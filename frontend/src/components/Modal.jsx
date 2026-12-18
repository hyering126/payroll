import {useEffect, useRef} from 'react';
import {X} from 'lucide-react';

// 공통 Large Modal 컴포넌트
export default function Modal({
                                  isOpen,
                                  title,
                                  onClose,
                                  children
                              }) {

    // 모달 요소 참조
    const dialogRef = useRef(null);

    // 모달 열기 및 닫기 처리
    useEffect(() => {

        const dialog = dialogRef.current;

        if (!dialog) {
            return;
        }

        // 모달 열기
        if (isOpen && !dialog.open) {
            dialog.showModal();
        }

        // 모달 닫기
        if (!isOpen && dialog.open) {
            dialog.close();
        }

    }, [isOpen]);

    // 모달 실행 중 배경 화면 스크롤 방지
    useEffect(() => {
        if (!isOpen) {
            return;
        }

        // 기존 스크롤 설정 저장
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        // 모달 종료 시 기존 스크롤 설정 복원
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    // ESC 키를 이용한 모달 닫기
    const handleCancel = (event) => {

        event.preventDefault();

        onClose();
    };

    return (
        <dialog
            ref={dialogRef}
            onCancel={handleCancel}
            aria-labelledby="modal-title"
            className="
                fixed inset-0 m-auto
                w-[calc(100%-32px)]
                max-w-6xl max-h-[90vh]
                overflow-hidden
                rounded-xl border border-slate-200
                bg-white p-0 shadow-2xl
                backdrop:bg-black/40
            "
        >

            <div className="flex max-h-[90vh] flex-col">

                {/* 모달 상단 제목 영역 */}
                <div className="
                    flex shrink-0 items-center
                    justify-between
                    bg-[#142B4A]
                    px-6 py-4 text-white
                ">

                    <h2
                        id="modal-title"
                        className="text-lg font-semibold"
                    >

                        {title}
                    </h2>

                    {/* 모달 닫기 버튼 */}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="모달 닫기"
                        className="
                            cursor-pointer rounded-md
                            p-1.5 transitoin-colors
                            hover:bg-white/20
                        "
                    >
                        <X size={22} />

                    </button>

                </div>

                {/* 모달 내부 콘텐츠 영역 */}
                <div className="
                    min-h-0 flex-1
                    overflow-y-auto p-6
                ">
                    {children}

                </div>

            </div>

        </dialog>
    );
}