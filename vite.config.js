import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// هذا الملف يضمن توافق الأكواد مع بيئة التشغيل في Vercel
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000
  }
})

