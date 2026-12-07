import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH is set by the GitHub Actions workflow:
// "/" for a repo named <username>.github.io, "/<repo>/" for any other repo.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
})
