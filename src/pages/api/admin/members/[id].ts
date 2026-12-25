import type { APIRoute } from 'astro';
import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { memberInputSchema } from '@/lib/validation/schemas';
import { isSameOrigin } from '@/lib/utils/security';

const idSchema = z.uuid();
const publishPatchSchema = z.object({
  is_published: z.boolean(),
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
    return new Response(JSON.stringify({ error: 'Invalid member ID.' }), {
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

  const keys = Object.keys(body);
  if (keys.length === 1 && keys[0] === 'is_published') {
    const pub = publishPatchSchema.safeParse(body);
    if (!pub.success) {
      return new Response(JSON.stringify({ error: 'Invalid publish value.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const { error } = await supabase
      .from('members')
      .update({ is_published: pub.data.is_published })
      .eq('id', idCheck.data);
    if (error) {
      return new Response(JSON.stringify({ error: 'Could not update member status.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const parsed = memberInputSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(
      JSON.stringify({ error: parsed.error.issues[0]?.message || 'Validation failed.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const v = parsed.data;
  const social_links: Record<string, string> = {};
  if (v.social_linkedin) social_links.linkedin = v.social_linkedin;
  if (v.social_github) social_links.github = v.social_github;
  if (v.social_instagram) social_links.instagram = v.social_instagram;
  if (v.social_website) social_links.website = v.social_website;
  if (v.social_email) social_links.email = v.social_email;

  const { error } = await supabase
    .from('members')
    .update({
      name: v.name,
      slug: v.slug,
      role: v.role,
      team_group: v.team_group,
      tenure: v.tenure,
      department: v.department,
      academic_year: v.academic_year,
      display_order: v.display_order,
      tagline: v.tagline,
      short_intro: v.short_intro,
      biography: v.biography,
      verdict_title: v.verdict_title,
      verdict_subtitle: v.verdict_subtitle,
      highlight_line: v.highlight_line,
      quote: v.quote,
      image_url: v.image_url,
      cutout_image_url: v.cutout_image_url,
      skills: v.skills,
      social_links,
      is_published: v.is_published,
      is_featured: v.is_featured,
    })
    .eq('id', idCheck.data);

  if (error) {
    const status = error.code === '23505' ? 409 : 500;
    const msg =
      error.code === '23505'
        ? 'A member with this slug already exists.'
        : 'Could not update member.';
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
    return new Response(JSON.stringify({ error: 'Invalid member ID.' }), {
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

  const { error } = await supabase.from('members').delete().eq('id', idCheck.data);
  if (error) {
    return new Response(JSON.stringify({ error: 'Could not delete member.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
