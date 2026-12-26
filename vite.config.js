import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps every path relative, so the dist folder works on any host.
export default defineConfig({ base: './', plugins: [react()] })
