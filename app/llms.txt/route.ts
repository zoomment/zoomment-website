import { llmsTxt } from '@/utils/llms';

// Written to out/llms.txt at build time (static export).
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
