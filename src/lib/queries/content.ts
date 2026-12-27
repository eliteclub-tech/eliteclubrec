import type { AstroCookies } from 'astro';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { PLACEHOLDER_EVENTS, PLACEHOLDER_MEMBERS } from '@/lib/data/placeholders';
import type { EventItem, Member, MemberSocialLinks, MemberStatItem } from '@/lib/types';

function normalizeMember(row: Record<string, unknown>): Member {
  const rawStats = row.stats;
  const stats: MemberStatItem[] = Array.isArray(rawStats)
    ? rawStats
        .filter((item): item is { value: string; label: string } =>
          Boolean(item && typeof item === 'object'),
        )
        .map((item) => ({ value: String(item.value ?? ''), label: String(item.label ?? '') }))
    : rawStats && typeof rawStats === 'object'
      ? Object.entries(rawStats as Record<string, unknown>)
          .filter(([, val]) => val !== null && val !== undefined && String(val).trim() !== '')
          .map(([label, val]) => ({
            value: String(val),
            label: label.replace(/_/g, ' '),
          }))
      : [];

  const rawSocials =
    row.social_links && typeof row.social_links === 'object' && !Array.isArray(row.social_links)
      ? (row.social_links as MemberSocialLinks)
      : {};

  return {
    id: String(row.id),
    name: String(row.name),
    slug: String(row.slug),
    role: String(row.role),
    team_group: (row.team_group as Member['team_group']) ?? 'events',
    tenure: String(row.tenure ?? '2026-27'),
    department: row.department ? String(row.department) : null,
    academic_year: row.academic_year ? String(row.academic_year) : null,
    display_order: Number(row.display_order ?? 0),
    tagline: row.tagline ? String(row.tagline) : null,
    short_intro: row.short_intro ? String(row.short_intro) : null,
    biography: row.biography ? String(row.biography) : null,
    verdict_title: row.verdict_title ? String(row.verdict_title) : null,
    verdict_subtitle: row.verdict_subtitle ? String(row.verdict_subtitle) : null,
    highlight_line: row.highlight_line ? String(row.highlight_line) : null,
    quote: row.quote ? String(row.quote) : null,
    image_url: row.image_url ? String(row.image_url) : null,
    cutout_image_url: row.cutout_image_url ? String(row.cutout_image_url) : null,
    skills: Array.isArray(row.skills) ? row.skills.map(String) : [],
    social_links: rawSocials,
    stats,
    is_published: Boolean(row.is_published),
    is_featured: Boolean(row.is_featured),
    created_at: String(row.created_at ?? ''),
    updated_at: String(row.updated_at ?? ''),
  };
}

function normalizeEvent(row: Record<string, unknown>): EventItem {
  return {
    id: String(row.id),
    title: String(row.title),
    slug: String(row.slug),
    summary: row.summary ? String(row.summary) : null,
    description: String(row.description),
    event_date: String(row.event_date),
    end_date: row.end_date ? String(row.end_date) : null,
    location: String(row.location),
    image_url: row.image_url ? String(row.image_url) : null,
    registration_url: row.registration_url ? String(row.registration_url) : null,
    seats_label: row.seats_label ? String(row.seats_label) : null,
    status: (row.status as EventItem['status']) ?? 'draft',
    is_featured: Boolean(row.is_featured),
    created_at: String(row.created_at ?? ''),
    updated_at: String(row.updated_at ?? ''),
  };
}

export async function getPublishedMembers(
  request: Request,
  cookies: AstroCookies,
): Promise<{ members: Member[]; usingPlaceholders: boolean }> {
  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    return { members: PLACEHOLDER_MEMBERS, usingPlaceholders: true };
  }

  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) return { members: PLACEHOLDER_MEMBERS, usingPlaceholders: true };

  const { data, error } = await supabase
    .from('members')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true })
    .order('name', { ascending: true });

  if (error || !data) {
    console.error('Failed to load published members:', error?.message);
    return { members: [], usingPlaceholders: false };
  }

  return { members: data.map((row) => normalizeMember(row)), usingPlaceholders: false };
}

export async function getPublishedMemberBySlug(
  request: Request,
  cookies: AstroCookies,
  slug: string,
): Promise<{ member: Member | null; usingPlaceholders: boolean }> {
  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    const found = PLACEHOLDER_MEMBERS.find((m) => m.slug === slug && m.is_published) ?? null;
    return { member: found, usingPlaceholders: true };
  }

  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) return { member: null, usingPlaceholders: false };

  const { data, error } = await supabase
    .from('members')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();

  if (error || !data) {
    return { member: null, usingPlaceholders: false };
  }
  return { member: normalizeMember(data), usingPlaceholders: false };
}

export async function getPublishedEvents(
  request: Request,
  cookies: AstroCookies,
): Promise<{ events: EventItem[]; usingPlaceholders: boolean }> {
  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    return { events: PLACEHOLDER_EVENTS, usingPlaceholders: true };
  }

  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) return { events: PLACEHOLDER_EVENTS, usingPlaceholders: true };

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .in('status', ['upcoming', 'ongoing', 'completed'])
    .order('event_date', { ascending: false });

  if (error || !data) {
    console.error('Failed to load published events:', error?.message);
    return { events: [], usingPlaceholders: false };
  }

  return { events: data.map((row) => normalizeEvent(row)), usingPlaceholders: false };
}

export async function getPublishedEventBySlug(
  request: Request,
  cookies: AstroCookies,
  slug: string,
): Promise<{ event: EventItem | null; usingPlaceholders: boolean }> {
  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    const found = PLACEHOLDER_EVENTS.find((e) => e.slug === slug && e.status !== 'draft') ?? null;
    return { event: found, usingPlaceholders: true };
  }

  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) return { event: null, usingPlaceholders: false };

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('slug', slug)
    .in('status', ['upcoming', 'ongoing', 'completed'])
    .maybeSingle();

  if (error || !data) {
    return { event: null, usingPlaceholders: false };
  }
  return { event: normalizeEvent(data), usingPlaceholders: false };
}

export async function getAdminMembers(request: Request, cookies: AstroCookies): Promise<Member[]> {
  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('members')
    .select('*')
    .order('display_order', { ascending: true })
    .order('name', { ascending: true });

  if (error || !data) {
    console.error('Failed to load admin members:', error?.message);
    return [];
  }
  return data.map((row) => normalizeMember(row));
}

export async function getAdminMemberById(
  request: Request,
  cookies: AstroCookies,
  id: string,
): Promise<Member | null> {
  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) return null;

  const { data, error } = await supabase.from('members').select('*').eq('id', id).maybeSingle();
  if (error || !data) return null;
  return normalizeMember(data);
}

export async function getAdminEvents(
  request: Request,
  cookies: AstroCookies,
): Promise<EventItem[]> {
  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: false });

  if (error || !data) {
    console.error('Failed to load admin events:', error?.message);
    return [];
  }
  return data.map((row) => normalizeEvent(row));
}

export async function getAdminEventById(
  request: Request,
  cookies: AstroCookies,
  id: string,
): Promise<EventItem | null> {
  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) return null;

  const { data, error } = await supabase.from('events').select('*').eq('id', id).maybeSingle();
  if (error || !data) return null;
  return normalizeEvent(data);
}
