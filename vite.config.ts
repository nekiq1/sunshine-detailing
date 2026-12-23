import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

function localLeadApi(): Plugin {
  return {
    name: 'sunshine-local-lead-api',
    configureServer(server) {
      server.middlewares.use('/api/lead', (req, res, _next) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: false, message: 'Method not allowed' }));
          return;
        }

        let body = '';
        req.on('data', (chunk: Buffer) => {
          body += chunk.toString();
          if (body.length > 100_000) req.destroy();
        });
        req.on('end', async () => {
          try {
            const lead = JSON.parse(body) as Record<string, unknown>;
            const root = process.cwd();
            const dataDir = path.join(root, 'data');
            await mkdir(dataDir, { recursive: true });
            await appendFile(path.join(dataDir, 'leads.jsonl'), `${JSON.stringify({ ...lead, createdAt: new Date().toISOString() })}\n`, 'utf8');
            res.statusCode = 201;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ ok: true }));
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ ok: false, message: 'Invalid request body' }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localLeadApi()],
  server: { port: 5173, strictPort: true },
  build: { sourcemap: false },
});
