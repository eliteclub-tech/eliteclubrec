-- ============================================================================
-- Elite Club Portal — Security & Performance Hardening Migration
-- Resolves Supabase advisor warnings:
--   - auth_rls_initplan (use (select auth.uid()))
--   - multiple_permissive_policies (separate anon vs authenticated SELECT policies)
--   - anon_security_definer_function_executable (revoke is_admin() from anon)
-- ============================================================================

-- 1. Optimize is_admin() with scalar subquery and restrict execute to authenticated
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
    WHERE user_id = (SELECT auth.uid())
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- 2. Optimize admin_users RLS initplan
DROP POLICY IF EXISTS "Users can check own admin status" ON public.admin_users;
CREATE POLICY "Users can check own admin status"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

-- 3. Consolidate SELECT policies on members (eliminates multiple_permissive_policies)
DROP POLICY IF EXISTS "Public can view published members" ON public.members;
DROP POLICY IF EXISTS "Admins can view all members" ON public.members;

CREATE POLICY "Anon can view published members"
  ON public.members
  FOR SELECT
  TO anon
  USING (is_published = true);

CREATE POLICY "Authenticated can view published or admin all members"
  ON public.members
  FOR SELECT
  TO authenticated
  USING (is_published = true OR (SELECT public.is_admin()));

-- 4. Consolidate SELECT policies on events (eliminates multiple_permissive_policies)
DROP POLICY IF EXISTS "Public can view published events" ON public.events;
DROP POLICY IF EXISTS "Admins can view all events" ON public.events;

CREATE POLICY "Anon can view published events"
  ON public.events
  FOR SELECT
  TO anon
  USING (status IN ('upcoming', 'ongoing', 'completed'));

CREATE POLICY "Authenticated can view published or admin all events"
  ON public.events
  FOR SELECT
  TO authenticated
  USING (status IN ('upcoming', 'ongoing', 'completed') OR (SELECT public.is_admin()));
