-- ============================================================================
-- Elite Club Portal — Initial Database Schema & Security Policies
-- Apply via Supabase SQL Editor or `supabase db push`
-- ============================================================================

-- 1. Extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Updated-at trigger helper
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 3. Administrator allowlist (only 2-3 authorized admins, managed by DB owner)
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Admins/authenticated users may only check whether their own UID is allowlisted
DROP POLICY IF EXISTS "Users can check own admin status" ON public.admin_users;
CREATE POLICY "Users can check own admin status"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Helper used across RLS policies (cannot be spoofed by client roles)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- 4. Members (26 individual portfolio profiles, editable by admins only)
CREATE TABLE IF NOT EXISTS public.members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 120),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  role text NOT NULL CHECK (char_length(trim(role)) BETWEEN 2 AND 120),
  team_group text NOT NULL DEFAULT 'events' CHECK (team_group IN ('executive', 'events', 'tech', 'design', 'operations')),
  tenure text NOT NULL DEFAULT '2026-27' CHECK (tenure ~ '^[0-9]{4}-[0-9]{2}$'),
  department text,
  academic_year text,
  display_order integer NOT NULL DEFAULT 0,
  tagline text,
  short_intro text,
  biography text,
  verdict_title text,
  verdict_subtitle text,
  highlight_line text,
  quote text,
  image_url text CHECK (image_url IS NULL OR image_url ~ '^(/|https://|http://)'),
  cutout_image_url text CHECK (cutout_image_url IS NULL OR cutout_image_url ~ '^(/|https://|http://)'),
  skills text[] NOT NULL DEFAULT '{}',
  social_links jsonb NOT NULL DEFAULT '{}'::jsonb,
  stats jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_published boolean NOT NULL DEFAULT false,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_members_published_order
  ON public.members (is_published, display_order, name);
CREATE INDEX IF NOT EXISTS idx_members_team_tenure
  ON public.members (team_group, tenure);

DROP TRIGGER IF EXISTS trg_members_updated_at ON public.members;
CREATE TRIGGER trg_members_updated_at
  BEFORE UPDATE ON public.members
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view published members" ON public.members;
CREATE POLICY "Public can view published members"
  ON public.members
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins can view all members" ON public.members;
CREATE POLICY "Admins can view all members"
  ON public.members
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can insert members" ON public.members;
CREATE POLICY "Admins can insert members"
  ON public.members
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update members" ON public.members;
CREATE POLICY "Admins can update members"
  ON public.members
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete members" ON public.members;
CREATE POLICY "Admins can delete members"
  ON public.members
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- 5. Events (drafts strictly private; published visible publicly)
CREATE TABLE IF NOT EXISTS public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 160),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text,
  description text NOT NULL CHECK (char_length(trim(description)) BETWEEN 10 AND 8000),
  event_date timestamptz NOT NULL,
  end_date timestamptz,
  location text NOT NULL CHECK (char_length(trim(location)) BETWEEN 2 AND 200),
  image_url text CHECK (image_url IS NULL OR image_url ~ '^(/|https://|http://)'),
  registration_url text CHECK (registration_url IS NULL OR registration_url ~ '^https?://'),
  seats_label text,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'upcoming', 'ongoing', 'completed')),
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_events_status_date
  ON public.events (status, event_date DESC);

DROP TRIGGER IF EXISTS trg_events_updated_at ON public.events;
CREATE TRIGGER trg_events_updated_at
  BEFORE UPDATE ON public.events
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view published events" ON public.events;
CREATE POLICY "Public can view published events"
  ON public.events
  FOR SELECT
  TO anon, authenticated
  USING (status IN ('upcoming', 'ongoing', 'completed'));

DROP POLICY IF EXISTS "Admins can view all events" ON public.events;
CREATE POLICY "Admins can view all events"
  ON public.events
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can insert events" ON public.events;
CREATE POLICY "Admins can insert events"
  ON public.events
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update events" ON public.events;
CREATE POLICY "Admins can update events"
  ON public.events
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete events" ON public.events;
CREATE POLICY "Admins can delete events"
  ON public.events
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- 6. Contact messages (write-only for public, read/delete strictly for admins)
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (char_length(trim(email)) BETWEEN 5 AND 180),
  message text NOT NULL CHECK (char_length(trim(message)) BETWEEN 10 AND 3000),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit contact message" ON public.contact_messages;
CREATE POLICY "Anyone can submit contact message"
  ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can read contact messages" ON public.contact_messages;
CREATE POLICY "Admins can read contact messages"
  ON public.contact_messages
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete contact messages" ON public.contact_messages;
CREATE POLICY "Admins can delete contact messages"
  ON public.contact_messages
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- 7. Storage bucket for member portraits & event posters
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'elite-media',
  'elite-media',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp'];

DROP POLICY IF EXISTS "Public can view elite media" ON storage.objects;
CREATE POLICY "Public can view elite media"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'elite-media');

DROP POLICY IF EXISTS "Admins can upload elite media" ON storage.objects;
CREATE POLICY "Admins can upload elite media"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'elite-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can update elite media" ON storage.objects;
CREATE POLICY "Admins can update elite media"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'elite-media' AND public.is_admin())
  WITH CHECK (bucket_id = 'elite-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can delete elite media" ON storage.objects;
CREATE POLICY "Admins can delete elite media"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'elite-media' AND public.is_admin());
