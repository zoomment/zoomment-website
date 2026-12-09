import { NextRequest, NextResponse } from 'next/server';
import { clearTokenCookie, isWellFormedJwt } from '@/utils/auth-token';

// Asks the API whether a token belongs to a real user before we store it.
const isValidToken = async (token: string): Promise<boolean> => {
  if (!isWellFormedJwt(token)) return false;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/users/profile`,
      {
        headers: { token },
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      }
    );
    return response.status === 200;
  } catch {
    return false;
  }
};

export async function proxy(request: NextRequest) {
  let token = request.cookies.get('zoommentToken')?.value;
  const url = request.nextUrl;
  const newToken = url.searchParams.get('zoommentToken');

  if (newToken) {
    url.searchParams.delete('zoommentToken');

    const res = NextResponse.redirect(url);

    if (!(await isValidToken(newToken))) {
      return res;
    }

    res.cookies.set('zoommentToken', newToken, {
      expires: new Date(+new Date() + 30000000000),
      path: '/',
      domain: `.${url.hostname}`,
      sameSite: 'none',
      secure: true,
    });

    return res;
  }

  // A cookie that isn't even shaped like a JWT can never work: drop it and
  // carry on as a logged-out visitor.
  let clearCookie = false;
  if (token && !isWellFormedJwt(token)) {
    token = undefined;
    clearCookie = true;
  }

  let res: NextResponse | undefined;

  if (token && url.pathname.startsWith('/auth') && url.pathname !== '/auth/logout') {
    res = NextResponse.redirect(new URL('/dashboard', url), 302);
  } else if (!token && url.pathname.startsWith('/dashboard')) {
    res = NextResponse.redirect(new URL('/auth', url), 302);
  }

  if (clearCookie) {
    return clearTokenCookie(res ?? NextResponse.next(), url.hostname);
  }

  return res;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
