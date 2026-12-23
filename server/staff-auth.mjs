import { createHmac, timingSafeEqual } from 'node:crypto';

export const STAFF_COOKIE_NAME = 'sunshine_staff_session';
export const STAFF_SESSION_SECONDS = 12 * 60 * 60;
const MIN_PASSWORD_LENGTH = 12;
const MIN_SESSION_SECRET_LENGTH = 32;

export function getStaffAuthConfig(env = process.env) {
  const password = env.STAFF_PASSWORD || '';
  const configuredSessionSecret = env.STAFF_SESSION_SECRET || '';
  const sessionSecret = configuredSessionSecret || password;

  if (password.length < MIN_PASSWORD_LENGTH) return null;
  if (configuredSessionSecret && configuredSessionSecret.length < MIN_SESSION_SECRET_LENGTH) return null;

  return { password, sessionSecret };
}

export function safeStringEqual(left, right) {
  const leftBuffer = Buffer.from(String(left));
  const rightBuffer = Buffer.from(String(right));
  if (leftBuffer.length !== rightBuffer.length || leftBuffer.length === 0) return false;
  return timingSafeEqual(leftBuffer, rightBuffer);
}

export function verifyStaffPassword(candidate, env = process.env) {
  const config = getStaffAuthConfig(env);
  return Boolean(config && safeStringEqual(candidate, config.password));
}

export function createStaffSessionToken(env = process.env, now = Date.now()) {
  const config = getStaffAuthConfig(env);
  if (!config) return null;

  const payload = Buffer.from(JSON.stringify({
    role: 'staff',
    issuedAt: now,
    expiresAt: now + STAFF_SESSION_SECONDS * 1000,
  })).toString('base64url');
  const signature = createHmac('sha256', config.sessionSecret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function verifyStaffSessionToken(token, env = process.env, now = Date.now()) {
  const config = getStaffAuthConfig(env);
  if (!config || typeof token !== 'string') return false;

  const separator = token.lastIndexOf('.');
  if (separator <= 0) return false;
  const payload = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  const expected = createHmac('sha256', config.sessionSecret).update(payload).digest('base64url');
  if (!safeStringEqual(signature, expected)) return false;

  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return session?.role === 'staff'
      && Number.isFinite(session.expiresAt)
      && session.expiresAt > now
      && Number.isFinite(session.issuedAt)
      && session.issuedAt <= now + 60_000;
  } catch {
    return false;
  }
}

export function readCookie(cookieHeader, name = STAFF_COOKIE_NAME) {
  if (typeof cookieHeader !== 'string') return '';
  for (const item of cookieHeader.split(';')) {
    const separator = item.indexOf('=');
    if (separator < 0) continue;
    if (item.slice(0, separator).trim() === name) {
      return item.slice(separator + 1).trim();
    }
  }
  return '';
}

export function buildStaffCookie(token, secure = false) {
  const securePart = secure ? '; Secure' : '';
  return `${STAFF_COOKIE_NAME}=${token}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${STAFF_SESSION_SECONDS}${securePart}`;
}

export function clearStaffCookie(secure = false) {
  const securePart = secure ? '; Secure' : '';
  return `${STAFF_COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT${securePart}`;
}

export function isSecureRequest(request) {
  const forwardedProto = request?.headers?.['x-forwarded-proto'];
  return process.env.VERCEL === '1' || forwardedProto === 'https';
}

export function hasStaffSession(request, env = process.env) {
  const token = readCookie(request?.headers?.cookie);
  return verifyStaffSessionToken(token, env);
}
