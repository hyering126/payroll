import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

import { Eye, EyeOff, Wallet } from 'lucide-react'

// 로그인 화면 컴포넌트
export default function LoginPage() {

    // AuthContext에서 로그인 함수 가져오기
    const { login } = useAuth();

    // 아이디 입력값 관리
    const [username, setUsername] = useState('');

    // 비밀번호 입력값 관리
    const [password, setPassword] = useState('');

    // 비밀번호 표시 여부 확인
    const [showPassword, setShowPassword] = useState(false);

    // 입력 항목별 오류 메시지 관리
    const [errors, setErrors] = useState({});

    // 로그인 요청 진행 상태 관리
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 로그인 실패 메시지 관리
    const [loginError, setLoginError] = useState('');

    // 로그인 입력값 검증
    const validate = () => {

        const newErrors = {};

        // 아이디 필수 입력 및 형식 검증
        if (!username.trim()) {
            newErrors.username = '아이디를 입력해 주세요.';
        } else if (username.length > 50) {
            newErrors.username = '아이디는 50자 이하로 입력해 주세요.';
        } else if (!/^[a-zA-Z][a-zA-Z0-9]*$/.test(username)) {
            newErrors.username = '아이디는 영문으로 시작해야 하며 영문과 숫자만 사용할 수 있습니다.';
        }

        // 비밀번호 필수 입력 및 형식 검증
        if (!password) {
            newErrors.password = '비밀번호를 입력해 주세요.';
        } else if (password.length > 72) {
            newErrors.password = '비밀번호는 72자 이하로 입력해 주세요.';
        } else if (!/^[a-zA-Z0-9]+$/.test(password)) {
            newErrors.password = '비밀번호는 영문과 숫자만 사용할 수 있습니다.';
        }

        // 오류 메시지 저장
        setErrors(newErrors);

        // 오류가 없는 경우 true 반환
        return Object.keys(newErrors).length === 0;
    };

    // 로그인 버튼 클릭 및 Enter 입력 처리
    const handleSubmit = async (event) => {

        // 브라우저 기본 폼 제출 방지
        event.preventDefault();

        // 중복 로그인 요청 방지
        if (isSubmitting) {
            return;
        }

        // 기존 로그인 오류 메시지 초기화
        setLoginError('');

        // 입력값 검증 실패 시 로그인 중단
        if (!validate()) {
            return;
        }

        // 로그인 요청 시작
        setIsSubmitting(true);

        try {

            // 백엔드 로그인 API 호출
            await login(username, password);

            // 로그인 성공 후 비밀번호 입력값 초기화
            setPassword('');

        } catch (error) {

            // 서버 응다 상태 및 오류 정보 조회
            const status = error.response?.status;
            const data = error.response?.data;

            // 입력값 검증 오류
            if (status === 400 && data?.fieldErrors) {

                setErrors(data.fieldErrors);

                setLoginError(
                    data.message || '입력한 정보를 다시 확인해 주세요.'
                );

                // 아이디 또는 비밀번호 불일치
            } else if (status === 401) {

                setLoginError(
                    '아이디 또는 비밀번호가 일치하지 않습니다.'
                );

                // CSRF 토큰 및 접근 권한 오류
            } else if (status === 403) {

                setLoginError(
                    '보안 인증에 실패했습니다. 다시 시도해 주세요.'
                );

                // 서버 연결 실패
            } else if (!error.response) {

                setLoginError(
                    '서버에 연결할 수 없습니다.'
                );

                // 기타 서버 오류
            } else {

                setLoginError(
                    '로그인 처리 중 오류가 발생했습니다.'
                );
            }
            } finally {

                // 로그인 요청 종료
                setIsSubmitting(false);
            }
        };


    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">

            {/* 로그인 영역 */}
            <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-10 shadow-sm">

                {/* 롤그인 화면 제목 */}
                <div className="mb-8 text-center">

                    <div
                        className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#142B4A] text-white">
                        <Wallet size={28}/>
                    </div>

                    <h1 className="text-2xl font-bold text-[#142B4A]">
                        급여 관리 시스템
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        서비스 이용을 위해 로그인해 주세요.
                    </p>

                </div>

                {/* 로그인 입력 폼 */}
                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                >
                    {/* 아이디 입력 영역 */}
                    <div>

                        <label
                            htmlFor="username"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            아이디
                            <span className="ml-1 text-red-500">*</span>
                        </label>

                        <input
                            id="username"
                            name="username"
                            type="text"
                            value={username}
                            onChange={(event) => {
                                setUsername(event.target.value);

                                setErrors((previous) => ({
                                    ...previous,
                                    username: ''
                                }));
                            }}
                            placeholder="아이디를 입력해 주세요."
                            autoComplete="username"
                            maxLength={50}
                            required
                            aria-invalid={Boolean(errors.username)}
                            className={`h-12 w-full rounded-md border px-3 text-sm outline-none focus:border-[#142B4A] ${
                                errors.username
                                    ? 'border-red-500'
                                    : 'border-slate-300'
                            }`}
                        />

                        {/* 아이디 오류 메시지 */}
                        {errors.username && (
                            <p className="mt-2 text-xs text-red-500">
                                {errors.username}
                            </p>
                        )}

                    </div>

                    {/* 비밀번호 입력 영역 */}
                    <div>

                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            비밀번호
                            <span className="ml-1 text-red-500">*</span>
                        </label>

                        <div className="relative">

                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(event) => {
                                    setPassword(event.target.value);

                                    setErrors((previous) => ({
                                        ...previous,
                                        password: ''
                                    }));
                                }}
                                placeholder="비밀번호를 입력해 주세요."
                                autoComplete="current-password"
                                maxLength={72}
                                required
                                aria-invalid={Boolean(errors.password)}
                                className={`h-12 w-full rounded-md border px-3 pr-12 text-sm outline-none focus:border-[#142B4A] ${
                                    errors.password
                                        ? 'border-red-500'
                                        : 'border-slate-300'
                                }`}
                            />

                            {/* 비밀번호 표시 및 숨기기 버튼 */}
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={
                                    showPassword
                                        ? '비밀번호 숨기기'
                                        : '비밀번호 표시'
                                }
                                className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-500 hover:text-[#142B4A]"
                            >
                                {showPassword
                                    ? <EyeOff size={19}/>
                                    : <Eye size={19}/>
                                }
                            </button>

                        </div>

                        {/* 비밀번호 오류 메시지 */}
                        {errors.password && (
                            <p className="mt-2 text-xs text-red-500">
                                {errors.password}
                            </p>
                        )}

                    </div>

                    {/* 로그인 실패 메시지 */}
                    {loginError && (
                        <p
                            role="alert"
                            className="text-sm text-center text-red-500"
                            >
                            {loginError}
                        </p>
                    )}
                    
                    {/* 로그인 버튼 */}
                    <button
                        type="submit"
                        className="h-12 w-full cursor-pointer rounded-md bg-[#142B4A] text-sm font-semibold text-white transition-colors hover:bg-[#203E63]"
                    >
                        로그인
                    </button>

                </form>

            </div>

        </main>
    );
}