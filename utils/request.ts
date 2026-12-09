export type Options = {
  path?: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD';
  data?: object | null;
  headers?: object;
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export const isAuthError = (e: unknown): e is ApiError =>
  e instanceof ApiError && (e.status === 401 || e.status === 403);

export const request = async ({
  path = '',
  method = 'GET',
  data = null,
  headers = {},
}: Options) => {
  const options: RequestInit = {
    method: method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  };

  if (!['DELETE', 'GET', 'HEAD'].includes(method)) {
    options.body = JSON.stringify(data);
  }

  let response: Response;
  try {
    response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, options);
  } catch {
    throw new ApiError('Could not reach the server. Please try again.', 0);
  }

  let json: any = null;
  try {
    json = await response.json();
  } catch {
    // Non-JSON body (e.g. a proxy error page).
  }

  if (!response.ok) {
    throw new ApiError(
      (json && typeof json.message === 'string' && json.message) ||
        'Something went wrong!',
      response.status
    );
  }

  if (json === null) {
    throw new ApiError('Something went wrong!', response.status);
  }

  return json;
};
