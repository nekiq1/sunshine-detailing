export const STAFF_COOKIE_NAME: string;
export const STAFF_SESSION_SECONDS: number;

export interface StaffAuthConfig {
  password: string;
  sessionSecret: string;
}

export function getStaffAuthConfig(env?: Record<string, string | undefined>): StaffAuthConfig | null;
export function safeStringEqual(left: string, right: string): boolean;
export function verifyStaffPassword(candidate: string, env?: Record<string, string | undefined>): boolean;
export function createStaffSessionToken(env?: Record<string, string | undefined>, now?: number): string | null;
export function verifyStaffSessionToken(token: string, env?: Record<string, string | undefined>, now?: number): boolean;
export function readCookie(cookieHeader: string | undefined, name?: string): string;
export function buildStaffCookie(token: string, secure?: boolean): string;
export function clearStaffCookie(secure?: boolean): string;
export function isSecureRequest(request: { headers?: Record<string, string | string[] | undefined> }): boolean;
export function hasStaffSession(request: { headers?: Record<string, string | string[] | undefined> }, env?: Record<string, string | undefined>): boolean;
