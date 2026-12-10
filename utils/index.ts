export const errorMessage = (e: unknown): string =>
  e instanceof Error && e.message ? e.message : 'Something went wrong!';
