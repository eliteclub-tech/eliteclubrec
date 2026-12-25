import type { APIRoute } from 'astro';
import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { eventInputSchema } from '@/lib/validation/schemas';
import { isSameOrigin } from '@/lib/utils/security';

const idSchema = z.uuid();
const statusPatchSchema = z.object({
  status: z.enum(['draft', 'upcoming', 'ongoing', 'completed']),
});

export const PATCH: APIRoute = async ({ params, request, cookies, url }) => {
  if (!isSameOrigin(request, url)) {
    return new Response(JSON.stringify({ error: 'Invalid request origin.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const idCheck = idSchema.safeParse(params.id);
  if (!idCheck.success) {
    return new Response(JSON.stringify({ error: 'Invalid event ID.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON payload.' }), {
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

  // Allow lightweight status-only update (publish / unpublish / mark completed)
  const keys = Object.keys(body);
  const updatePayload =
    keys.length === 1 && keys[0] === 'status'
      ? statusPatchSchema.safeParse(body)
      : eventInputSchema.safeParse(body);

  if (!updatePayload.success) {
    return new Response(
      JSON.stringify({ error: updatePayload.error.issues[0]?.message || 'Validation failed.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const { error } = await supabase.from('events').update(updatePayload.data).eq('id', idCheck.data);
  if (error) {
    const status = error.code === '23505' ? 409 : 500;
    const msg =
      error.code === '23505'
        ? 'An event with this slug already exists.'
        : 'Could not update event.';
    return new Response(JSON.stringify({ error: msg }), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const DELETE: APIRoute = async ({ params, request, cookies, url }) => {
  if (!isSameOrigin(request, url)) {
    return new Response(JSON.stringify({ error: 'Invalid request origin.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const idCheck = idSchema.safeParse(params.id);
  if (!idCheck.success) {
    return new Response(JSON.stringify({ error: 'Invalid event ID.' }), {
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

  const { error } = await supabase.from('events').delete().eq('id', idCheck.data);
  if (error) {
    return new Response(JSON.stringify({ error: 'Could not delete event.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
