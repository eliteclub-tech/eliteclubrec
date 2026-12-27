/**
 * Security & formatting utilities shared across server and client code.
 */

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

/**
 * Allows only relative root paths (/...), http://, https://, and optionally mailto:.
 * Rejects javascript:, data:, vbscript:, protocol-relative //, and malformed URLs.
 */
export function safeUrl(
  raw: string | null | undefined,
  options: { allowRelative?: boolean; allowMailto?: boolean } = {},
): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (options.allowRelative && trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  if (options.allowMailto && trimmed.toLowerCase().startsWith('mailto:')) {
    const addr = trimmed.slice(7).trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr) ? `mailto:${addr}` : null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Format an ISO date string into a consistent human-readable label.
 */
export function formatEventDate(iso: string, endIso?: string | null): string {
  const start = new Date(iso);
  if (Number.isNaN(start.getTime())) return 'Date TBA';

  const dateFmt = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  if (endIso) {
    const end = new Date(endIso);
    if (!Number.isNaN(end.getTime()) && end.toDateString() !== start.toDateString()) {
      return `${dateFmt.format(start)} – ${dateFmt.format(end)}`;
    }
  }
  return dateFmt.format(start);
}

/**
 * Format a datetime string for HTML <input type="datetime-local">.
 */
export function toDateTimeLocalValue(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/**
 * Validate uploaded image binary magic bytes instead of trusting extension or MIME header.
 */
export function detectImageMime(
  bytes: Uint8Array,
): 'image/jpeg' | 'image/png' | 'image/webp' | null {
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg';
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return 'image/png';
  }

  // WebP: RIFF....WEBP
  const isRiff = bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46;
  const isWebp = bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;
  if (isRiff && isWebp) {
    return 'image/webp';
  }

  return null;
}

export function extensionForMime(mime: 'image/jpeg' | 'image/png' | 'image/webp'): string {
  switch (mime) {
    case 'image/jpeg':
      return 'jpg';
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
  }
}

/**
 * Safely serialize JSON-LD for <script type="application/ld+json"> preventing script-tag breakout.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Split a full name into stacked display lines for the Member Portfolio hero.
 */
export function splitDisplayName(fullName: string): { first: string; rest: string } {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) {
    return { first: parts[0].toUpperCase(), rest: '' };
  }
  return {
    first: parts[0].toUpperCase(),
    rest: `${parts.slice(1).join(' ').toUpperCase()}.`,
  };
}

/**
 * Extract up to 2 crisp uppercase initials for monogram avatars when no photo is uploaded.
 */
export function getInitials(fullName: string): string {
  const parts = fullName
    .split('—')[0]
    .trim()
    .split(/[\s.]+/)
    .filter(Boolean);
  if (parts.length === 0) return 'EL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Verify request Origin header matches current URL origin for CSRF protection.
 */
export function isSameOrigin(request: Request, url: URL): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // Same-origin form posts in some clients omit Origin; Astro checkOrigin also runs
  try {
    return new URL(origin).origin === url.origin;
  } catch {
    return false;
  }
}

/**
 * Ensure redirect target is a strictly internal path (prevents open redirects).
 */
export function safeInternalPath(raw: string | null | undefined, fallback = '/admin'): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback;
  }
  return trimmed;
}
