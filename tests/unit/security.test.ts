import { describe, expect, it } from 'vitest';
import {
  detectImageMime,
  safeInternalPath,
  safeJsonLd,
  safeUrl,
  slugify,
  splitDisplayName,
} from '@/lib/utils/security';

describe('slugify', () => {
  it('converts names and titles into clean URL slugs', () => {
    expect(slugify('Elite Leadership Summit 2026!')).toBe('elite-leadership-summit-2026');
    expect(slugify("Member 01 — O'Connor")).toBe('member-01-oconnor');
    expect(slugify('  Multiple   Spaces  ')).toBe('multiple-spaces');
  });
});

describe('safeUrl', () => {
  it('allows https and http URLs', () => {
    expect(safeUrl('https://elite.example/path')).toBe('https://elite.example/path');
    expect(safeUrl('http://localhost:4321')).toBe('http://localhost:4321/');
  });

  it('blocks javascript, data, and protocol-relative URLs', () => {
    expect(safeUrl('javascript:alert(1)')).toBeNull();
    expect(safeUrl('data:text/html,<script>alert(1)</script>')).toBeNull();
    expect(safeUrl('//evil.example/payload', { allowRelative: true })).toBeNull();
  });

  it('allows relative root paths only when explicitly opted in', () => {
    expect(safeUrl('/images/avatar.webp')).toBeNull();
    expect(safeUrl('/images/avatar.webp', { allowRelative: true })).toBe('/images/avatar.webp');
  });

  it('validates mailto URLs only when enabled', () => {
    expect(safeUrl('mailto:team@elite.org', { allowMailto: true })).toBe('mailto:team@elite.org');
    expect(safeUrl('mailto:not-an-email', { allowMailto: true })).toBeNull();
  });
});

describe('detectImageMime', () => {
  it('detects JPEG, PNG, and WebP magic bytes and rejects fake payloads', () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const webp = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]);
    const fakeSvg = new Uint8Array(Buffer.from('<svg onload=alert(1)></svg>'));

    expect(detectImageMime(jpeg)).toBe('image/jpeg');
    expect(detectImageMime(png)).toBe('image/png');
    expect(detectImageMime(webp)).toBe('image/webp');
    expect(detectImageMime(fakeSvg)).toBeNull();
  });
});

describe('safeInternalPath', () => {
  it('prevents open redirects', () => {
    expect(safeInternalPath('/admin/events')).toBe('/admin/events');
    expect(safeInternalPath('https://evil.example')).toBe('/admin');
    expect(safeInternalPath('//evil.example')).toBe('/admin');
    expect(safeInternalPath('/\\evil.example')).toBe('/admin');
  });
});

describe('safeJsonLd and splitDisplayName', () => {
  it('escapes < characters in JSON-LD', () => {
    const out = safeJsonLd({ name: '</script><script>alert(1)</script>' });
    expect(out).not.toContain('</script>');
    expect(out).toContain('\\u003c/script>');
  });

  it('splits display names cleanly', () => {
    expect(splitDisplayName('Aarav Sharma')).toEqual({ first: 'AARAV', rest: 'SHARMA.' });
    expect(splitDisplayName('Elite')).toEqual({ first: 'ELITE', rest: '' });
  });
});
