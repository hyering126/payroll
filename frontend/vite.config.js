import { defineConfig } from "vite";
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";

// Vite 개발 서버 및 플러그인 설정
export default defineConfig({

    plugins: [
        react(),
        tailwindcss(),
    ],

    // 프론트엔드 개발 서버 설정
    server : {

        // 프론트엔드 서버 포트
        port : 5173,

        // 백엔드 API 요청 전달 설정
        proxy : {
            '/api': {
                target: 'http://localhost:8080',
                changeOrigin: true,
            },
        },
    },
})