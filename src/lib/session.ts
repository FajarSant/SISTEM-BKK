import 'server-only';

import crypto from 'crypto';

export const SESSION_COOKIE_NAME = 'bkk_session';
const SESSION_VERSION = 'v1';
const DEFAULT_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export type SessionPayload = {
  pengguna_id: string;
  nama: string;
  email: string;
  peran: string;
  exp: number;
  iat: number;
};

function base64UrlEncode(input: Buffer | string) {
  const buf = typeof input === 'string' ? Buffer.from(input, 'utf8') : input;
  return buf
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function base64UrlDecodeToString(input: string) {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  return Buffer.from(normalized + pad, 'base64').toString('utf8');
}

function getSessionSecret() {
  const secret = process.env.AUTH_SESSION_SECRET;
  if (!secret) {
    throw new Error('Missing env: AUTH_SESSION_SECRET');
  }
  return secret;
}

function sign(data: string, secret: string) {
  const hmac = crypto.createHmac('sha256', secret);
  hmac.update(data);
  return base64UrlEncode(hmac.digest());
}

function timingSafeEqual(a: string, b: string) {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}

export function createSessionToken(
  input: Omit<SessionPayload, 'exp' | 'iat'>,
  opts?: { maxAgeSeconds?: number }
) {
  const now = Math.floor(Date.now() / 1000);
  const maxAgeSeconds = opts?.maxAgeSeconds ?? DEFAULT_MAX_AGE_SECONDS;
  const payload: SessionPayload = {
    ...input,
    iat: now,
    exp: now + maxAgeSeconds,
  };

  const payloadB64 = base64UrlEncode(JSON.stringify(payload));
  const secret = getSessionSecret();
  const sig = sign(`${SESSION_VERSION}.${payloadB64}`, secret);
  return `${SESSION_VERSION}.${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const [version, payloadB64, sig] = token.split('.');
    if (version !== SESSION_VERSION || !payloadB64 || !sig) return null;

    const secret = getSessionSecret();
    const expectedSig = sign(`${version}.${payloadB64}`, secret);
    if (!timingSafeEqual(sig, expectedSig)) return null;

    const payloadRaw = base64UrlDecodeToString(payloadB64);
    const payload = JSON.parse(payloadRaw) as SessionPayload;

    const now = Math.floor(Date.now() / 1000);
    if (!payload?.pengguna_id || !payload?.peran) return null;
    if (typeof payload.exp !== 'number' || payload.exp <= now) return null;

    return payload;
  } catch {
    return null;
  }
}

