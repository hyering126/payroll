import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

// JavaScript 및 React 코드 검사 설정
export default defineConfig([

    // 검사 대상에서 제외할 폴더
    globalIgnores(['dist']),

    {
        // 검사할 파일 확장자
        files: ['**/*.{js,jsx}'],

        // 코드 검사 규칙
        extends: [
            js.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
        ],

        // JavaScript 실행 환경 설정
        languageOptions: {
            ecmaVersion: 'latest',
            globals: globals.browser,
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
                sourceType: 'module',
            },
        },
    },
])