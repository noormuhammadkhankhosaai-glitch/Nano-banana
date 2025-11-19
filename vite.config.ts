import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Crucial for static hosting in subdirectories or when the app is not served from the root.
  // This ensures all asset paths (JS, CSS) are relative to the index.html file.
  base: './', 
  build: {
    // The standard output directory for the production build.
    // All your deployable files will be in this 'dist' folder.
    outDir: 'dist', 
  },
});