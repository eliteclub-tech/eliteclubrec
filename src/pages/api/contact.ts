import type { APIRoute } from 'astro';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { contactInputSchema } from '@/lib/validation/schemas';
import { isSameOrigin } from '@/lib/utils/security';

const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

export const POST: APIRoute = async ({ request, cookies, url, clientAddress }) => {
  if (!isSameOrigin(request, url)) {
    return new Response(JSON.stringify({ error: 'Invalid request origin.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const clientKey = clientAddress || request.headers.get('x-forwarded-for') || 'unknown';
  if (!checkRateLimit(clientKey)) {
    return new Response(
      JSON.stringify({ error: 'Too many messages sent. Please wait a few minutes and try again.' }),
      { status: 429, headers: { 'Content-Type': 'application/json' } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON payload.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const parsed = contactInputSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(
      JSON.stringify({ error: parsed.error.issues[0]?.message || 'Please check your input.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  // Silently accept honeypot triggers without storing
  if (parsed.data.website) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!getSupabaseConfig().isConfigured) {
    return new Response(
      JSON.stringify({
        error:
          'Contact storage is not connected yet (Supabase environment variables are missing). Please email the club directly once published.',
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) {
    return new Response(JSON.stringify({ error: 'Service temporarily unavailable.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { error } = await supabase.from('contact_messages').insert({
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    message: parsed.data.message,
  });

  if (error) {
    console.error('Failed to store contact message:', error.message);
    return new Response(
      JSON.stringify({ error: 'Could not save your message. Please try again.' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};
