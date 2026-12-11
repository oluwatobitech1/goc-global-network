import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`        → standard production build in /dist (pre-rendered)
// `npm run build:single` → one self-contained HTML file in /dist-single (images embedded)
export default defineConfig(({ mode, isSsrBuild }) => {
  const single = mode === 'single';
  return {
    plugins: [react(), ...(single && !isSsrBuild ? [viteSingleFile()] : [])],
    build: {
      ...(single && !isSsrBuild ? { outDir: 'dist-single' } : {}),
      // In single-file mode the pre-render must embed images exactly as the client bundle does.
      ...(single ? { assetsInlineLimit: Number.MAX_SAFE_INTEGER } : {}),
    },
  };
});
