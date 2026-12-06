import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {defineConfig, type Plugin} from 'vite';

const rootDir = import.meta.dirname;

function enforceModuleMimePlugin(): Plugin {
  const devModuleExtRE = /\.(?:[cm]?[jt]sx?)$/;
  const prodModuleExtRE = /\.(?:[cm]?js)$/;
  const wasmExtRE = /\.wasm$/;

  const attachMimeMiddleware = (
    middlewares: {
      use: (
        fn: (
          req: {url?: string},
          res: {setHeader: (name: string, value: string) => void},
          next: () => void,
        ) => void,
      ) => void;
    },
    includeTypeScript: boolean,
  ) => {
    middlewares.use((req, res, next) => {
      const cleanPath = req.url?.split('?')[0].split('#')[0] ?? '';
      if (wasmExtRE.test(cleanPath)) {
        res.setHeader('Content-Type', 'application/wasm');
      } else if (
        includeTypeScript ? devModuleExtRE.test(cleanPath) : prodModuleExtRE.test(cleanPath)
      ) {
        res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
      }
      next();
    });
  };

  return {
    name: 'enforce-module-mime',
    configureServer(server) {
      attachMimeMiddleware(server.middlewares, true);
    },
    configurePreviewServer(server) {
      attachMimeMiddleware(server.middlewares, false);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      enforceModuleMimePlugin(),
      {
        name: 'resolve-social-image-urls',
        transformIndexHtml(html) {
          const rawUrl =
            process.env.URL ||
            process.env.DEPLOY_PRIME_URL ||
            process.env.SITE_URL ||
            (process.env.VERCEL_PROJECT_PRODUCTION_URL
              ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
              : '');
          const siteUrl = rawUrl.replace(/\/+$/, '');
          if (!siteUrl) {
            return html.replace(
              /\s*<meta property="og:image:secure_url"[^>]*>\r?\n?/g,
              '\n',
            );
          }
          return html.replace(/content="\/og-logo\.png"/g, `content="${siteUrl}/og-logo.png"`);
        },
      },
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
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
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
