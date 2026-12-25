import type { APIRoute } from 'astro';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { eventInputSchema } from '@/lib/validation/schemas';
import { isSameOrigin } from '@/lib/utils/security';

export const POST: APIRoute = async ({ request, cookies, url }) => {
  if (!isSameOrigin(request, url)) {
    return new Response(JSON.stringify({ error: 'Invalid request origin.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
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

  const parsed = eventInputSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(
      JSON.stringify({ error: parsed.error.issues[0]?.message || 'Validation failed.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) {
    return new Response(JSON.stringify({ error: 'Database unavailable.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { data, error } = await supabase
    .from('events')
    .insert(parsed.data)
    .select('id, slug')
    .single();
  if (error) {
    const status = error.code === '23505' ? 409 : 500;
    const msg =
      error.code === '23505'
        ? 'An event with this slug already exists.'
        : 'Could not create event.';
    return new Response(JSON.stringify({ error: msg }), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true, event: data }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};
