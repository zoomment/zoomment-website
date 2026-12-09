import { NextRequest, NextResponse } from 'next/server';
import { clearTokenCookie } from '@/utils/auth-token';

// Server components can't modify cookies, so they redirect here when the API
// rejects the stored token. We drop the cookie and send the user to sign in.
export function GET(request: NextRequest) {
  const res = NextResponse.redirect(new URL('/auth', request.nextUrl), 302);
  res.headers.set('Cache-Control', 'no-store');
  return clearTokenCookie(res, request.nextUrl.hostname);
}
