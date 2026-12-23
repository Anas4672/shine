import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function minifyHtmlPlugin() {
  return {
    name: 'minify-html-production',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        // Remove HTML comments
        .replace(/<!--[\s\S]*?-->/g, '')
        // Minify JSON-LD blocks onto a single line
        .replace(
          /(<script\s+type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi,
          (_, open, json, close) => {
            try {
              return `${open}${JSON.stringify(JSON.parse(json))}${close}`;
            } catch {
              return `${open}${json.replace(/\s+/g, ' ').trim()}${close}`;
            }
          }
        )
        // Collapse newlines and inter-tag whitespace into a single compact line
        .replace(/>\s+</g, '><')
        .replace(/\s{2,}/g, ' ')
        .trim();
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), minifyHtmlPlugin()],
  esbuild: {
    drop: ['console', 'debugger'],
    legalComments: 'none',
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    cssMinify: 'esbuild',
    modulePreload: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[hash].js',
        chunkFileNames: 'assets/[hash].js',
        assetFileNames: 'assets/[hash][extname]',
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'r';
          }
          if (
            id.includes('node_modules/three/') ||
            id.includes('node_modules/@react-three/') ||
            id.includes('node_modules/three-stdlib/')
          ) {
            return 't';
          }
          if (id.includes('node_modules/gsap/')) {
            return 'g';
          }
        },
      },
    },
  },
});
