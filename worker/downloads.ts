/**
 * Downloads served from the R2 bucket bound as DOWNLOADS (wrangler.jsonc).
 *
 * Installers are too large to ship with the site's static files (Cloudflare caps those at
 * 25 MiB each) and shouldn't live in git, so they're uploaded to R2 in the Cloudflare
 * dashboard (R2 → reconms-downloads → Upload) and served at /downloads/<file name>:
 * an object named "connect.msi" is https://reconms.com/downloads/connect.msi.
 * Uploading a file with the same name replaces it; the link stays the same.
 */
import type { Env } from './index';

export const DOWNLOADS_PREFIX = '/downloads/';

const contentTypes: Record<string, string> = {
  msi: 'application/x-msi',
  exe: 'application/vnd.microsoft.portable-executable',
  pkg: 'application/octet-stream',
  dmg: 'application/x-apple-diskimage',
  zip: 'application/zip',
  pdf: 'application/pdf',
};

// Plain file names only: no folders, no "..", nothing that could reach other objects.
const SAFE_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;

/** The usual headers for files sent from Worker code (public/_headers doesn't apply here). */
function baseHeaders(): Headers {
  return new Headers({
    'Strict-Transport-Security': 'max-age=31536000',
    'X-Content-Type-Options': 'nosniff',
    // Installers and documents shouldn't show up in search results.
    'X-Robots-Tag': 'noindex, nofollow',
  });
}

export async function handleDownload(request: Request, env: Env, notFound: () => Promise<Response>): Promise<Response> {
  const name = decodeURIComponent(new URL(request.url).pathname.slice(DOWNLOADS_PREFIX.length));
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  if (!SAFE_NAME.test(name) || !env.DOWNLOADS) {
    return notFound();
  }

  // Supports resumable downloads (Range) and revalidation (If-None-Match / If-Modified-Since).
  const object = await env.DOWNLOADS.get(name, { range: request.headers, onlyIf: request.headers });
  if (!object) {
    return notFound();
  }

  const headers = baseHeaders();
  object.writeHttpMetadata(headers);
  const extension = name.split('.').pop()?.toLowerCase() ?? '';
  // Prefer our own type over whatever the dashboard guessed at upload.
  headers.set('Content-Type', contentTypes[extension] ?? headers.get('Content-Type') ?? 'application/octet-stream');
  headers.set('Content-Disposition', `attachment; filename="${name}"`);
  headers.set('ETag', object.httpEtag);
  headers.set('Last-Modified', object.uploaded.toUTCString());
  headers.set('Accept-Ranges', 'bytes');
  // Short cache so a replaced installer reaches people within the hour; ETag makes rechecks cheap.
  headers.set('Cache-Control', 'public, max-age=3600');

  // A conditional request matched: no body (R2 returns metadata only).
  if (!('body' in object)) {
    return new Response(null, { status: 304, headers });
  }

  const range = object.range as { offset?: number; length?: number; suffix?: number } | undefined;
  if (range && request.headers.has('Range')) {
    const length = range.suffix ?? range.length ?? object.size;
    const offset = range.suffix !== undefined ? object.size - range.suffix : (range.offset ?? 0);
    headers.set('Content-Range', `bytes ${offset}-${offset + length - 1}/${object.size}`);
    headers.set('Content-Length', String(length));
    return new Response(request.method === 'HEAD' ? null : object.body, { status: 206, headers });
  }

  headers.set('Content-Length', String(object.size));
  return new Response(request.method === 'HEAD' ? null : object.body, { headers });
}
