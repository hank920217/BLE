import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration
//
// - `base` is set to './' so that all assets use relative paths. This is
//   important when deploying to GitHub Pages, which serves static files
//   from a subdirectory. Without a relative base path the app would try to
//   fetch resources from the root of the domain and fail on refresh.
// - `plugins` registers the React plugin to enable JSX transformation.
// - `build.outDir` controls where the compiled files are placed. The default
//   value is 'dist', which is suitable for most deployments. If you
//   prefer using a `docs` folder for GitHub Pages you can change this
//   value accordingly.

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist'
  }
});