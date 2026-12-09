import type { NextResponse } from 'next/server';

export const TOKEN_COOKIE = 'zoommentToken';

// Cheap structural check: three base64url segments with a JSON payload.
// It does not verify the signature; the API does that.
export const isWellFormedJwt = (token: string): boolean => {
  const parts = token.split('.');
  if (parts.length !== 3 || parts.some((part) => !part)) return false;

  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64));
    return typeof payload === 'object' && payload !== null;
  } catch {
    return false;
  }
};

// Expire the token cookie both in its domain-wide form (how it is set) and
// as a host-only cookie, so any leftover variant is gone.
export const clearTokenCookie = (res: NextResponse, hostname: string) => {
  res.cookies.set(TOKEN_COOKIE, '', {
    expires: new Date(0),
    path: '/',
    domain: `.${hostname}`,
    sameSite: 'none',
    secure: true,
  });
  res.headers.append(
    'Set-Cookie',
    `${TOKEN_COOKIE}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Secure; SameSite=None`
  );
  return res;
};
