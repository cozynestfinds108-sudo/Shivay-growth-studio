import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: process.env.VITE_BASE_PATH || './',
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
        },
      },
      {
        name: 'single-file-html-bundle',
        apply: 'build',
        enforce: 'post',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const htmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(htmlPath)) {
            return;
          }

          let html = fs.readFileSync(htmlPath, 'utf8');
          const filesToDelete = new Set<string>();

          const resolveDistAsset = (url: string) => {
            const stripped = url.replace(/^\.?\//, '');
            const assetsIdx = stripped.indexOf('assets/');
            return assetsIdx >= 0 ? stripped.slice(assetsIdx) : stripped;
          };

          // Inline all stylesheet links pointing to built assets/*.css
          html = html.replace(
            /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+\.css)["'][^>]*>/gi,
            (tag, href: string) => {
              const relPath = resolveDistAsset(href);
              const fullPath = path.join(distDir, relPath);
              if (!fs.existsSync(fullPath)) return tag;
              const css = fs.readFileSync(fullPath, 'utf8').replace(/<\/style/gi, '<\\/style');
              filesToDelete.add(fullPath);
              return `<style>${css}</style>`;
            },
          );

          // Inline module scripts pointing to built assets/*.js
          const inlineScripts: string[] = [];
          html = html.replace(
            /<script\b[^>]*type=["']module["'][^>]*src=["']([^"']+\.js)["'][^>]*><\/script>/gi,
            (tag, src: string) => {
              const relPath = resolveDistAsset(src);
              const fullPath = path.join(distDir, relPath);
              if (!fs.existsSync(fullPath)) return tag;
              const js = fs.readFileSync(fullPath, 'utf8').replace(/<\/script/gi, '<\\/script');
              filesToDelete.add(fullPath);
              inlineScripts.push(`<script type="module">${js}</script>`);
              return '';
            },
          );

          if (inlineScripts.length > 0) {
            html = html.replace(/<\/body>/i, () => `${inlineScripts.join('\n')}\n  </body>`);
          }

          fs.writeFileSync(htmlPath, html, 'utf8');
          for (const filePath of filesToDelete) {
            if (fs.existsSync(filePath)) {
              fs.unlinkSync(filePath);
            }
          }
        },
      },
    ],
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
