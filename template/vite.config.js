import { defineConfig } from 'vite'
import WebframeworkPlugin from 'webframework-plugin'

// https://vite.dev/config/
export default defineConfig({
  plugins: [WebframeworkPlugin()],
  base: "./"
})