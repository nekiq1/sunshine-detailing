import { createServer } from 'node:http';
import { appendFile, mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bodyLimit, validateLead } from './lead-validation.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const dataDir = path.join(root, 'data');
const leadsFile = path.join(dataDir, 'leads.jsonl');
const port = Number(process.env.PORT || 4173);

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

async function collectBody(request) {
  let body = '';
  for await (const chunk of request) {
    body += chunk.toString();
    if (body.length > bodyLimit()) throw new Error('BODY_TOO_LARGE');
  }
  return JSON.parse(body || '{}');
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);

  if (url.pathname === '/api/health') {
    response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ ok: true, service: 'sunshine-detailing' }));
    return;
  }

  if (url.pathname === '/api/lead') {
    if (request.method !== 'POST') {
      response.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8', Allow: 'POST' });
      response.end(JSON.stringify({ ok: false, message: 'Method not allowed' }));
      return;
    }

    try {
      const payload = await collectBody(request);
      const result = validateLead(payload);
      if (!result.ok) {
        response.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        response.end(JSON.stringify(result));
        return;
      }
      await mkdir(dataDir, { recursive: true });
      await appendFile(leadsFile, `${JSON.stringify(result.data)}\n`, 'utf8');
      response.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' });
      response.end(JSON.stringify({ ok: true, id: result.data.id }));
    } catch (error) {
      const status = error instanceof Error && error.message === 'BODY_TOO_LARGE' ? 413 : 400;
      response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
      response.end(JSON.stringify({ ok: false, message: status === 413 ? 'Слишком большой запрос.' : 'Не удалось обработать заявку.' }));
    }
    return;
  }

  try {
    const requestedPath = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
    const filePath = path.resolve(dist, `.${requestedPath}`);
    if (!filePath.startsWith(`${dist}${path.sep}`) && filePath !== path.join(dist, 'index.html')) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }
    let target = filePath;
    try {
      const fileStat = await stat(target);
      if (fileStat.isDirectory()) target = path.join(target, 'index.html');
    } catch {
      target = path.join(dist, 'index.html');
    }
    const contents = await readFile(target);
    response.writeHead(200, { 'Content-Type': mime[path.extname(target).toLowerCase()] || 'application/octet-stream' });
    response.end(contents);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Sunshine Detailing is running at http://localhost:${port}`);
});
