import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import {
  buildStaffCookie,
  clearStaffCookie,
  createStaffSessionToken,
  getStaffAuthConfig,
  hasStaffSession,
  verifyStaffPassword,
} from './server/staff-auth.mjs';

async function readRequestBody(request: AsyncIterable<Buffer | string>): Promise<Record<string, unknown> | null> {
  let body = '';
  for await (const chunk of request) {
    body += chunk.toString();
    if (body.length > 8_192) throw new Error('BODY_TOO_LARGE');
  }
  try {
    const parsed: unknown = JSON.parse(body || '{}');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed as Record<string, unknown>
      : null;
  } catch {
    return null;
  }
}

function sendJson(response: { statusCode: number; setHeader: (name: string, value: string) => void; end: (body: string) => void }, status: number, payload: unknown) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store, max-age=0');
  response.end(JSON.stringify(payload));
}

function localApi(): Plugin {
  return {
    name: 'sunshine-local-api',
    configureServer(server) {
      server.middlewares.use('/api/auth', async (request, response, next) => {
        if (!['GET', 'POST', 'DELETE'].includes(request.method || '')) {
          response.setHeader('Allow', 'GET, POST, DELETE');
          sendJson(response, 405, { ok: false, message: 'Метод не поддерживается.' });
          return;
        }

        if (!getStaffAuthConfig()) {
          sendJson(response, 503, {
            ok: false,
            authenticated: false,
            message: 'Авторизация сотрудника не настроена. Создайте .env и задайте STAFF_PASSWORD.',
          });
          return;
        }

        const secure = request.headers['x-forwarded-proto'] === 'https';
        if (request.method === 'GET') {
          const authenticated = hasStaffSession(request);
          sendJson(response, authenticated ? 200 : 401, { ok: authenticated, authenticated });
          return;
        }

        if (request.method === 'DELETE') {
          response.setHeader('Set-Cookie', clearStaffCookie(secure));
          sendJson(response, 200, { ok: true, authenticated: false });
          return;
        }

        try {
          const body = await readRequestBody(request);
          const candidate = typeof body?.password === 'string' ? body.password : '';
          if (!verifyStaffPassword(candidate)) {
            sendJson(response, 401, { ok: false, message: 'Неверный пароль сотрудника.' });
            return;
          }
          const token = createStaffSessionToken();
          if (!token) {
            sendJson(response, 503, { ok: false, message: 'Не удалось создать сессию. Проверьте настройки окружения.' });
            return;
          }
          response.setHeader('Set-Cookie', buildStaffCookie(token, secure));
          sendJson(response, 200, { ok: true, authenticated: true, name: 'Сотрудник Sunshine' });
        } catch (error) {
          const tooLarge = error instanceof Error && error.message === 'BODY_TOO_LARGE';
          sendJson(response, tooLarge ? 413 : 400, { ok: false, message: tooLarge ? 'Запрос слишком большой.' : 'Не удалось обработать запрос.' });
        }
      });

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

export default defineConfig(({ mode }) => {
  // Load private server-side values for local API middleware only. They are not
  // exposed to the browser because no VITE_ prefix or define injection is used.
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));

  return {
    plugins: [react(), localApi()],
    server: { port: 5173, strictPort: true },
    build: { sourcemap: false },
  };
});
