const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
};

// The API stores comment text HTML-escaped. Decode it (in a single pass, so
// "&amp;lt;" stays "&lt;") for display as plain React text. Never pass the
// result to innerHTML.
export const decodeEntities = (input: string | null | undefined): string => {
  if (!input) return '';
  return input.replace(
    /&(#\d+|#x[0-9a-f]+|[a-z]+);/gi,
    (match, entity: string) => {
      if (entity[0] === '#') {
        const code =
          entity[1] === 'x' || entity[1] === 'X'
            ? parseInt(entity.slice(2), 16)
            : parseInt(entity.slice(1), 10);
        if (!Number.isFinite(code) || code < 0 || code > 0x10ffff) return match;
        try {
          return String.fromCodePoint(code);
        } catch {
          return match;
        }
      }
      return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
    }
  );
};

// Returns the URL only if it is an absolute http(s) URL; anything else
// (javascript:, data:, relative, garbage) yields null.
export const safeHttpUrl = (value: string | null | undefined): string | null => {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:'
      ? url.href
      : null;
  } catch {
    return null;
  }
};

export const errorMessage = (e: unknown): string =>
  e instanceof Error && e.message ? e.message : 'Something went wrong!';
