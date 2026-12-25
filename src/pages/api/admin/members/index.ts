import type { APIRoute } from 'astro';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { memberInputSchema } from '@/lib/validation/schemas';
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

  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) {
    return new Response(JSON.stringify({ error: 'Database unavailable.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { data, error } = await supabase
    .from('members')
    .insert({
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
    .select('id, slug')
    .single();

  if (error) {
    const status = error.code === '23505' ? 409 : 500;
    const msg =
      error.code === '23505'
        ? 'A member with this slug already exists.'
        : 'Could not create member.';
    return new Response(JSON.stringify({ error: msg }), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true, member: data }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};
