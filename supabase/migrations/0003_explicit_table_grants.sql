-- ============================================================================
-- Elite Club Portal — Explicit Least-Privilege Table Grants
-- Required on Supabase Postgres 17 projects where public schema tables do not
-- grant anon/authenticated privileges automatically. RLS policies remain the
-- row-level authorization boundary.
-- ============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Publicly readable tables (draft/unpublished rows hidden by RLS)
GRANT SELECT ON public.members TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.members TO authenticated;

GRANT SELECT ON public.events TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.events TO authenticated;

-- Contact messages: write-only for anon, read/delete only for admins via RLS
GRANT INSERT ON public.contact_messages TO anon;
GRANT INSERT, SELECT, DELETE ON public.contact_messages TO authenticated;

-- Admin allowlist: authenticated users may only check their own row via RLS
REVOKE ALL ON public.admin_users FROM anon;
GRANT SELECT ON public.admin_users TO authenticated;
