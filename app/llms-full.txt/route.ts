import { llmsFullTxt } from '@/utils/llms';

// Written to out/llms-full.txt at build time (static export).
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsFullTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
