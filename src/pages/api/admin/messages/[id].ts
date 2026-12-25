import type { APIRoute } from 'astro';
import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { isSameOrigin } from '@/lib/utils/security';

const idSchema = z.uuid();

export const DELETE: APIRoute = async ({ params, request, cookies, url }) => {
  if (!isSameOrigin(request, url)) {
    return new Response(JSON.stringify({ error: 'Invalid request origin.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const idCheck = idSchema.safeParse(params.id);
  if (!idCheck.success) {
    return new Response(JSON.stringify({ error: 'Invalid message ID.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) {
    return new Response(JSON.stringify({ error: 'Database unavailable.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { error } = await supabase.from('contact_messages').delete().eq('id', idCheck.data);
  if (error) {
    return new Response(JSON.stringify({ error: 'Could not delete message.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
