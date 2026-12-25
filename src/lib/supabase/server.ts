import { createServerClient, parseCookieHeader } from '@supabase/ssr';
import type { AstroCookies } from 'astro';
import { getSupabaseConfig } from './config';

export function createSupabaseServerClient(request: Request, cookies: AstroCookies) {
  const { url, publishableKey, isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    return null;
  }

  const isSecure =
    import.meta.env.PROD &&
    !request.url.startsWith('http://localhost') &&
    !request.url.startsWith('http://127.0.0.1');

  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return parseCookieHeader(request.headers.get('Cookie') ?? '').map((c) => ({
          name: c.name,
          value: c.value ?? '',
        }));
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          cookies.set(name, value, {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure: isSecure,
            ...options,
          });
        });
      },
    },
  });
}
