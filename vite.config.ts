import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative base ensures the static build works seamlessly on any GitHub Pages
  // subpath (https://<user>.github.io/<repo>/) as well as custom root domain (stensor.com.vn).
  base: './',
  plugins: [react(), tailwindcss()],
});
