import { defineMiddleware } from 'astro:middleware';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const onRequest = defineMiddleware(async (context, next) => {
  const { isConfigured } = getSupabaseConfig();
  context.locals.supabaseConfigured = isConfigured;
  context.locals.user = null;
  context.locals.isAdmin = false;

  const pathname = context.url.pathname;
  const isAdminPage = pathname === '/admin' || pathname.startsWith('/admin/');
  const isLoginPage = pathname === '/admin/login' || pathname === '/admin/login/';
  const isAdminApi = pathname.startsWith('/api/admin/');

  if (isConfigured && (isAdminPage || isAdminApi || pathname === '/api/auth/login')) {
    const supabase = createSupabaseServerClient(context.request, context.cookies);
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        context.locals.user = user;
        const { data: allowlistRow } = await supabase
          .from('admin_users')
          .select('user_id')
          .eq('user_id', user.id)
          .maybeSingle();
        context.locals.isAdmin = Boolean(allowlistRow);
      }
    }
  }

  // Enforce server-side admin guard for protected API routes
  if (isAdminApi) {
    if (!context.locals.supabaseConfigured) {
      return new Response(JSON.stringify({ error: 'Supabase is not configured on this server.' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (!context.locals.user) {
      return new Response(JSON.stringify({ error: 'Authentication required.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (!context.locals.isAdmin) {
      return new Response(JSON.stringify({ error: 'Administrator privileges required.' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  // Enforce server-side admin guard for /admin/* pages (except /admin/login)
  if (isAdminPage && !isLoginPage) {
    if (!context.locals.user || !context.locals.isAdmin) {
      const nextUrl = encodeURIComponent(pathname + context.url.search);
      return context.redirect(`/admin/login?next=${nextUrl}`);
    }
  }

  const response = await next();

  // Security headers on admin routes (defense in depth alongside netlify.toml)
  if (isAdminPage || isAdminApi) {
    response.headers.set('Cache-Control', 'no-store, max-age=0');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
});
