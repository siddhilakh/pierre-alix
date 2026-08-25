import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, Plugin} from 'vite';

function videoServePlugin(): Plugin {
  return {
    name: 'video-serve-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0];
        if (
          url === '/background.mp4' ||
          url === '/public/background.mp4' ||
          url === '/assets/background.mp4'
        ) {
          const candidates = [
            path.resolve(process.cwd(), 'public/background.mp4'),
            path.resolve(process.cwd(), 'background.mp4'),
            path.resolve(process.cwd(), 'assets/background.mp4'),
            path.resolve(process.cwd(), 'src/assets/background.mp4'),
          ];

          const filePath = candidates.find((p) => {
            if (!fs.existsSync(p)) return false;
            try {
              const stat = fs.statSync(p);
              // Only serve if file has actual video data (> 1KB)
              return stat.isFile() && stat.size > 1000;
            } catch {
              return false;
            }
          });

          if (filePath) {
            try {
              const stat = fs.statSync(filePath);
              const fileSize = stat.size;
              const range = req.headers.range;

              if (range) {
                const parts = range.replace(/bytes=/, '').split('-');
                const start = parseInt(parts[0], 10);
                const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
                const chunksize = end - start + 1;
                const file = fs.createReadStream(filePath, { start, end });
                const head = {
                  'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                  'Accept-Ranges': 'bytes',
                  'Content-Length': chunksize,
                  'Content-Type': 'video/mp4',
                  'Cache-Control': 'no-cache',
                };
                res.writeHead(206, head);
                file.pipe(res);
              } else {
                const head = {
                  'Content-Length': fileSize,
                  'Content-Type': 'video/mp4',
                  'Accept-Ranges': 'bytes',
                  'Cache-Control': 'no-cache',
                };
                res.writeHead(200, head);
                fs.createReadStream(filePath).pipe(res);
              }
              return;
            } catch {
              // continue to next
            }
          }
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), videoServePlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
