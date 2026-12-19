import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Project lives on /mnt/c under WSL2, where file-change events don't reach Linux; poll instead.
  server: { watch: { usePolling: true, interval: 300 } },
})
