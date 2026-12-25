-- ============================================================================
-- Elite Club Portal — Seed Data (26 Clearly Marked Placeholder Members + Events)
-- Run AFTER 0001_initial_schema.sql. Safe to re-run (ON CONFLICT DO NOTHING).
-- Replace placeholder copy via the Admin Dashboard with real club information.
-- ============================================================================

INSERT INTO public.members (
  name, slug, role, team_group, tenure, department, academic_year, display_order,
  tagline, short_intro, biography, verdict_title, verdict_subtitle, highlight_line, quote,
  image_url, cutout_image_url, skills, social_links, stats, is_published, is_featured
)
VALUES
  ('Member 01 — President', 'member-01', 'President', 'executive', '2026-27', 'Computer Science (Placeholder)', 'Final Year', 1, 'Replace with President tagline.', 'Placeholder executive profile. Update from Admin Dashboard.', 'Replace this placeholder biography with verified leadership journey and contributions.', 'Placeholder summary ready to personalize.', 'Editable by authorized Elite admins.', 'Verified highlights appear here.', '“Replace with a verified quote.”', '/images/avatar_exec_1.webp', '/images/avatar_exec_1_cutout.webp', ARRAY['Leadership','Strategy','Public Speaking','Partnerships'], '{}'::jsonb, '[{"value":"01","label":"Member Index"},{"value":"2026","label":"Tenure Cohort"}]'::jsonb, true, true),
  ('Member 02 — Vice President', 'member-02', 'Vice President', 'executive', '2026-27', 'Information Technology (Placeholder)', 'Third Year', 2, 'Replace with Vice President tagline.', 'Placeholder executive profile. Update from Admin Dashboard.', 'Replace this placeholder biography with verified details.', 'Placeholder summary ready to personalize.', 'Editable by authorized Elite admins.', 'Verified highlights appear here.', '“Replace with a verified quote.”', '/images/avatar_exec_2.webp', NULL, ARRAY['Program Design','Mentorship','Community','Operations'], '{}'::jsonb, '[{"value":"02","label":"Member Index"},{"value":"2026","label":"Tenure Cohort"}]'::jsonb, true, true),
  ('Member 03 — General Secretary', 'member-03', 'General Secretary', 'executive', '2026-27', 'Electronics & Comm. (Placeholder)', 'Third Year', 3, 'Replace with General Secretary tagline.', 'Placeholder executive profile. Update from Admin Dashboard.', 'Replace this placeholder biography with verified details.', 'Placeholder summary ready to personalize.', 'Editable by authorized Elite admins.', 'Verified highlights appear here.', '“Replace with a verified quote.”', '/images/avatar_exec_3.webp', NULL, ARRAY['Operations','Documentation','Planning','Coordination'], '{}'::jsonb, '[{"value":"03","label":"Member Index"},{"value":"2026","label":"Tenure Cohort"}]'::jsonb, true, true),
  ('Member 04 — Treasurer', 'member-04', 'Treasurer', 'executive', '2026-27', 'Management Studies (Placeholder)', 'Final Year', 4, 'Replace with Treasurer tagline.', 'Placeholder executive profile. Update from Admin Dashboard.', 'Replace this placeholder biography with verified details.', 'Placeholder summary ready to personalize.', 'Editable by authorized Elite admins.', 'Verified highlights appear here.', '“Replace with a verified quote.”', '/images/avatar_mentor_1.webp', NULL, ARRAY['Budgeting','Sponsorships','Reporting','Strategy'], '{}'::jsonb, '[{"value":"04","label":"Member Index"},{"value":"2026","label":"Tenure Cohort"}]'::jsonb, true, true),
  ('Member 05 — Events Lead', 'member-05', 'Events Lead', 'events', '2026-27', 'Computer Science (Placeholder)', 'Third Year', 5, 'Placeholder Events Team profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_2.webp', NULL, ARRAY['Event Logistics','Hospitality','Stage Management'], '{}'::jsonb, '[{"value":"05","label":"Member Index"}]'::jsonb, true, false),
  ('Member 06 — Stage & Motion', 'member-06', 'Stage & Motion', 'events', '2026-27', 'Media Studies (Placeholder)', 'Second Year', 6, 'Placeholder Events Team profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_1.webp', NULL, ARRAY['Production','Visual Cues','Scheduling'], '{}'::jsonb, '[{"value":"06","label":"Member Index"}]'::jsonb, true, false),
  ('Member 07 — Sponsorships', 'member-07', 'Sponsorships Coordinator', 'events', '2026-27', 'Business Admin (Placeholder)', 'Third Year', 7, 'Placeholder Events Team profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_3.webp', NULL, ARRAY['Partnerships','Outreach','Pitching'], '{}'::jsonb, '[{"value":"07","label":"Member Index"}]'::jsonb, true, false),
  ('Member 08 — Speaker Curation', 'member-08', 'Speaker Curation', 'events', '2026-27', 'Humanities (Placeholder)', 'Second Year', 8, 'Placeholder Events Team profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_mentor_1.webp', NULL, ARRAY['Curation','Interviews','Research'], '{}'::jsonb, '[{"value":"08","label":"Member Index"}]'::jsonb, true, false),
  ('Member 09 — Logistics', 'member-09', 'Logistics Coordinator', 'events', '2026-27', 'Mechanical Eng. (Placeholder)', 'Second Year', 9, 'Placeholder Events Team profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_1.webp', NULL, ARRAY['Check-In Systems','Venue Ops','Planning'], '{}'::jsonb, '[{"value":"09","label":"Member Index"}]'::jsonb, true, false),
  ('Member 10 — Hospitality', 'member-10', 'Hospitality Lead', 'events', '2026-27', 'Design (Placeholder)', 'First Year', 10, 'Placeholder Events Team profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_2.webp', NULL, ARRAY['Guest Experience','Communication','Coordination'], '{}'::jsonb, '[{"value":"10","label":"Member Index"}]'::jsonb, true, false),
  ('Member 11 — Tech Lead', 'member-11', 'AI Systems Lead', 'tech', '2026-27', 'Computer Science (Placeholder)', 'Final Year', 11, 'Placeholder Tech & AI profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_1.webp', '/images/avatar_exec_1_cutout.webp', ARRAY['Software Dev','AI & Systems','Architecture'], '{}'::jsonb, '[{"value":"11","label":"Member Index"}]'::jsonb, true, false),
  ('Member 12 — Full-Stack', 'member-12', 'Full-Stack Developer', 'tech', '2026-27', 'Computer Science (Placeholder)', 'Third Year', 12, 'Placeholder Tech & AI profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_3.webp', NULL, ARRAY['TypeScript','Web Apps','Databases'], '{}'::jsonb, '[{"value":"12","label":"Member Index"}]'::jsonb, true, false),
  ('Member 13 — ML Engineer', 'member-13', 'ML Engineer', 'tech', '2026-27', 'Data Science (Placeholder)', 'Third Year', 13, 'Placeholder Tech & AI profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_mentor_1.webp', NULL, ARRAY['Python','Applied AI','Data Analysis'], '{}'::jsonb, '[{"value":"13","label":"Member Index"}]'::jsonb, true, false),
  ('Member 14 — Cloud & DevOps', 'member-14', 'Cloud & DevOps', 'tech', '2026-27', 'Information Technology (Placeholder)', 'Second Year', 14, 'Placeholder Tech & AI profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_1.webp', NULL, ARRAY['CI/CD','Hosting','Security'], '{}'::jsonb, '[{"value":"14","label":"Member Index"}]'::jsonb, true, false),
  ('Member 15 — Product Engineer', 'member-15', 'Product Engineer', 'tech', '2026-27', 'Computer Science (Placeholder)', 'Second Year', 15, 'Placeholder Tech & AI profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_2.webp', NULL, ARRAY['Prototyping','Frontend','Accessibility'], '{}'::jsonb, '[{"value":"15","label":"Member Index"}]'::jsonb, true, false),
  ('Member 16 — Open Source', 'member-16', 'Open Source Lead', 'tech', '2026-27', 'Computer Science (Placeholder)', 'Second Year', 16, 'Placeholder Tech & AI profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_3.webp', NULL, ARRAY['Git','Code Review','Documentation'], '{}'::jsonb, '[{"value":"16","label":"Member Index"}]'::jsonb, true, false),
  ('Member 17 — Brand Director', 'member-17', 'Brand Director', 'design', '2026-27', 'Design (Placeholder)', 'Third Year', 17, 'Placeholder Design & Media profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_2.webp', NULL, ARRAY['Brand Identity','Typography','Figma'], '{}'::jsonb, '[{"value":"17","label":"Member Index"}]'::jsonb, true, false),
  ('Member 18 — Motion Design', 'member-18', 'Motion Designer', 'design', '2026-27', 'Animation & Media (Placeholder)', 'Second Year', 18, 'Placeholder Design & Media profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_3.webp', NULL, ARRAY['Motion Design','Video Editing','Visual Storytelling'], '{}'::jsonb, '[{"value":"18","label":"Member Index"}]'::jsonb, true, false),
  ('Member 19 — UI/UX Lead', 'member-19', 'UI/UX Lead', 'design', '2026-27', 'Design (Placeholder)', 'Third Year', 19, 'Placeholder Design & Media profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_mentor_1.webp', NULL, ARRAY['UI/UX','Design Systems','Prototyping'], '{}'::jsonb, '[{"value":"19","label":"Member Index"}]'::jsonb, true, false),
  ('Member 20 — Photography', 'member-20', 'Photography Lead', 'design', '2026-27', 'Visual Arts (Placeholder)', 'Second Year', 20, 'Placeholder Design & Media profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_1.webp', NULL, ARRAY['Portraits','Event Photography','Color Grading'], '{}'::jsonb, '[{"value":"20","label":"Member Index"}]'::jsonb, true, false),
  ('Member 21 — Editorial', 'member-21', 'Editorial & Content', 'design', '2026-27', 'Literature (Placeholder)', 'First Year', 21, 'Placeholder Design & Media profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_2.webp', NULL, ARRAY['Editorial Writing','Copywriting','Newsletters'], '{}'::jsonb, '[{"value":"21","label":"Member Index"}]'::jsonb, true, false),
  ('Member 22 — Outreach Lead', 'member-22', 'Outreach Lead', 'operations', '2026-27', 'Management Studies (Placeholder)', 'Third Year', 22, 'Placeholder Operations & PR profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_3.webp', NULL, ARRAY['Outreach','Community Building','Public Relations'], '{}'::jsonb, '[{"value":"22","label":"Member Index"}]'::jsonb, true, false),
  ('Member 23 — Campus Relations', 'member-23', 'Campus Relations', 'operations', '2026-27', 'Communications (Placeholder)', 'Second Year', 23, 'Placeholder Operations & PR profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_2.webp', NULL, ARRAY['Onboarding','Collaborations','Student Engagement'], '{}'::jsonb, '[{"value":"23","label":"Member Index"}]'::jsonb, true, false),
  ('Member 24 — Partnerships', 'member-24', 'Partnerships Lead', 'operations', '2026-27', 'Business Admin (Placeholder)', 'Third Year', 24, 'Placeholder Operations & PR profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_1.webp', NULL, ARRAY['Corporate Outreach','Workshops','Mentorship'], '{}'::jsonb, '[{"value":"24","label":"Member Index"}]'::jsonb, true, false),
  ('Member 25 — Alumni Network', 'member-25', 'Alumni Coordinator', 'operations', '2026-27', 'Economics (Placeholder)', 'Second Year', 25, 'Placeholder Operations & PR profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_mentor_1.webp', NULL, ARRAY['Networking','Roundtables','Communications'], '{}'::jsonb, '[{"value":"25","label":"Member Index"}]'::jsonb, true, false),
  ('Member 26 — Community Growth', 'member-26', 'Community Growth', 'operations', '2026-27', 'Communications (Placeholder)', 'First Year', 26, 'Placeholder Operations & PR profile.', 'Update from Admin Dashboard.', 'Replace with verified member biography.', NULL, NULL, NULL, NULL, '/images/avatar_exec_2.webp', NULL, ARRAY['Growth','Inclusive Culture','Peer Groups'], '{}'::jsonb, '[{"value":"26","label":"Member Index"}]'::jsonb, true, false)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.events (
  title, slug, summary, description, event_date, end_date, location, image_url, registration_url, seats_label, status, is_featured
)
VALUES
  (
    'Sample Upcoming Flagship Summit (Placeholder)',
    'sample-upcoming-summit',
    'Placeholder upcoming event matching the Stitch stacked event deck. Edit details in Admin.',
    'This is a placeholder upcoming event demonstrating shareable URLs, status filtering, posters, and registration links. Update or delete it in the Admin Dashboard.',
    '2027-01-24T09:30:00Z',
    '2027-01-24T17:00:00Z',
    'Main Auditorium (Placeholder Venue)',
    '/images/event_brochure.webp',
    NULL,
    'Details TBA (Placeholder)',
    'upcoming',
    true
  ),
  (
    'Sample Ongoing Cohort Sprint (Placeholder)',
    'sample-ongoing-cohort',
    'Placeholder ongoing initiative under the Ongoing filter.',
    'Replace with verified details about an active cohort or workshop series.',
    '2026-12-01T14:00:00Z',
    '2027-01-15T17:00:00Z',
    'Innovation Hub (Placeholder Venue)',
    '/images/hero_workshop.webp',
    NULL,
    'In progress (Placeholder)',
    'ongoing',
    false
  ),
  (
    'Sample Completed Builders Event (Placeholder)',
    'sample-completed-builders',
    'Placeholder completed event showing archived recaps.',
    'Replace with verified highlights and photos from a completed Elite event.',
    '2026-09-22T10:00:00Z',
    NULL,
    'Central Hall (Placeholder Venue)',
    '/images/gallery_3.webp',
    NULL,
    'Completed (Placeholder)',
    'completed',
    false
  )
ON CONFLICT (slug) DO NOTHING;
