import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
   resolve: {
    alias: {
      // 映射 forwardRef 到正确的导出路径
      '@chakra-ui/react': path.resolve(
        __dirname,
        'node_modules/@chakra-ui/react/dist/esm/index.js'
      ),
      // 补充缺失的导出（关键修复）
      './forwardRef': path.resolve(
        __dirname,
        'node_modules/@chakra-ui/react/dist/esm/forward-ref/index.js'
      ),
    },
  },
  server: {
    // 配置代理解决跨域
    proxy: {
      '/freetogame-api': {
        target: 'https://www.freetogame.com/api', // 目标接口域名
        changeOrigin: true, // 开启跨域
        rewrite: (path) => path.replace(/^\/freetogame-api/, '/api'), // 路径重写
      },
    },
  },
})
