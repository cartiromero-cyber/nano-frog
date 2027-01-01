import { createDecipheriv } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { getCurrentRep } from '@/lib/sales/auth';
import { edition } from './edition';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const headers = {
  'Cache-Control': 'private, no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Content-Security-Policy': "frame-ancestors 'self'",
  'Referrer-Policy': 'no-referrer',
};

export async function GET() {
  const rep = await getCurrentRep();
  if (!rep?.repId) return new Response('Staff access required', { status: 403, headers });
  try {
    const key = Buffer.from(process.env.SALES_REVIEW_KEY || '', 'base64');
    const data = Buffer.from(edition, 'base64');
    const decipher = createDecipheriv('aes-256-gcm', key, data.subarray(0, 12));
    decipher.setAuthTag(data.subarray(12, 28));
    const html = gunzipSync(Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]));
    return new Response(html.toString(), { headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } });
  } catch {
    return new Response('Review unavailable. Return to the sales portal.', { status: 503, headers });
  }
}
