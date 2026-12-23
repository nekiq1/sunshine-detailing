import {
  buildStaffCookie,
  clearStaffCookie,
  createStaffSessionToken,
  getStaffAuthConfig,
  hasStaffSession,
  isSecureRequest,
  verifyStaffPassword,
} from '../server/staff-auth.mjs';

function sendJson(response, status, payload) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store, max-age=0');
  response.end(JSON.stringify(payload));
}

function getBody(request) {
  if (request.body && typeof request.body === 'object') return request.body;
  if (typeof request.body === 'string') {
    try { return JSON.parse(request.body); } catch { return null; }
  }
  return null;
}

export default function handler(request, response) {
  const secure = isSecureRequest(request);
  const config = getStaffAuthConfig();

  if (!config) {
    return sendJson(response, 503, {
      ok: false,
      authenticated: false,
      message: 'Авторизация сотрудника не настроена. Добавьте STAFF_PASSWORD в переменные окружения.',
    });
  }

  if (request.method === 'GET') {
    const authenticated = hasStaffSession(request);
    return sendJson(response, authenticated ? 200 : 401, { ok: authenticated, authenticated });
  }

  if (request.method === 'POST') {
    const body = getBody(request);
    const candidate = typeof body?.password === 'string' ? body.password : '';
    if (!verifyStaffPassword(candidate)) {
      return sendJson(response, 401, { ok: false, message: 'Неверный пароль сотрудника.' });
    }

    const token = createStaffSessionToken();
    if (!token) {
      return sendJson(response, 503, { ok: false, message: 'Не удалось создать сессию. Проверьте настройки окружения.' });
    }
    response.setHeader('Set-Cookie', buildStaffCookie(token, secure));
    return sendJson(response, 200, { ok: true, authenticated: true, name: 'Сотрудник Sunshine' });
  }

  if (request.method === 'DELETE') {
    response.setHeader('Set-Cookie', clearStaffCookie(secure));
    return sendJson(response, 200, { ok: true, authenticated: false });
  }

  response.setHeader('Allow', 'GET, POST, DELETE');
  return sendJson(response, 405, { ok: false, message: 'Метод не поддерживается.' });
}
