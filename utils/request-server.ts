import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { request as req, isAuthError, Options } from './request';

type ServerOptions = Options & {
  // When true (default), a 401/403 from the API is treated as an invalid
  // session: the cookie is cleared and the user is sent to /auth.
  logoutOnAuthError?: boolean;
};

export const request = async ({
  logoutOnAuthError = true,
  ...options
}: ServerOptions) => {
  const cookiesList = await cookies();
  const token = cookiesList.get('zoommentToken')?.value || '';

  try {
    return await req({
      ...options,
      headers: {
        token,
        ...options.headers,
      },
    });
  } catch (e) {
    if (logoutOnAuthError && isAuthError(e)) {
      redirect('/auth/logout');
    }
    throw e;
  }
};
