import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Generate single-file standalone BellaCare_prototipo.html for WhatsApp sharing & offline laptop use
          try {
            const indexHtmlPath = path.resolve(distDir, 'index.html');
            const assetsDir = path.resolve(distDir, 'assets');
            if (fs.existsSync(indexHtmlPath) && fs.existsSync(assetsDir)) {
              let html = fs.readFileSync(indexHtmlPath, 'utf-8');
              const assetFiles = fs.readdirSync(assetsDir);
              const cssFiles = assetFiles.filter((f) => f.endsWith('.css'));
              const jsFiles = assetFiles.filter((f) => f.endsWith('.js'));

              const cssCombined = cssFiles
                .map((f) => fs.readFileSync(path.resolve(assetsDir, f), 'utf-8'))
                .join('\n');

              let jsCombined = jsFiles
                .map((f) => fs.readFileSync(path.resolve(assetsDir, f), 'utf-8'))
                .join('\n');

              const heroImgPath = path.resolve(
                __dirname,
                'public/assets/aistudio/image_34e45d00.png'
              );
              if (fs.existsSync(heroImgPath)) {
                const imgBase64 = fs.readFileSync(heroImgPath).toString('base64');
                const dataUri = `data:image/png;base64,${imgBase64}`;
                jsCombined = jsCombined
                  .split('/assets/aistudio/image_34e45d00.png')
                  .join(dataUri);
              }

              const safeJs = jsCombined.replace(/<\/script/gi, '<\\/script');

              html = html
                .replace(/<script[^>]*src="[^"]*assets\/[^"]+\.js"[^>]*><\/script>/gi, '')
                .replace(/<link[^>]*href="[^"]*assets\/[^"]+\.css"[^>]*>/gi, '');

              html = html.replace(
                '</head>',
                () => `<style>\n${cssCombined}\n</style>\n</head>`
              );
              html = html.replace(
                '<div id="root"></div>',
                () => `<div id="root"></div>\n<script>\n${safeJs}\n</script>`
              );

              const distProtoPath = path.resolve(distDir, 'BellaCare_prototipo.html');
              const publicProtoPath = path.resolve(
                __dirname,
                'public/BellaCare_prototipo.html'
              );
              fs.writeFileSync(indexHtmlPath, html, 'utf-8');
              fs.writeFileSync(distProtoPath, html, 'utf-8');
              fs.writeFileSync(publicProtoPath, html, 'utf-8');
            }
          } catch {
            // Ignore standalone export errors
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          inlineDynamicImports: true,
          format: 'iife' as const,
          name: 'BellaCareBundle',
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
