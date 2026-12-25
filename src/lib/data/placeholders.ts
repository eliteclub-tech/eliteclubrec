import type { EventItem, Member } from '@/lib/types';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
}

export interface FacultyItem {
  name: string;
  role: string;
  bio: string;
  accent?: boolean;
}

export interface MentorItem {
  name: string;
  role: string;
  img: string;
}

/**
 * Placeholder club data mirroring Stitch "Elite Design" for initial preview
 * when Supabase environment variables are not yet connected.
 * Replace with verified club information in Supabase Admin Dashboard.
 */
export const CLUB_META = {
  name: 'Elite',
  fullName: 'Elite Club',
  tagline: 'Where Leaders Are Made',
  email: 'contact@eliteclub.example',
  location: 'Campus Student Center (Placeholder)',
  socials: {
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
    github: 'https://github.com/',
    x: 'https://x.com/',
  },
  mission:
    'Empower students to lead with clarity, empathy, and technical confidence through real-world projects, peer mentorship, and campus-wide initiatives.',
  vision:
    'A vibrant campus ecosystem where every student has the platform, network, and courage to launch ideas that outlast their college years.',
  areasOfInterest: ['Public Speaking', 'Product Strategy', 'Event Design', 'Community Impact'],
};

export const PLACEHOLDER_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    src: '/images/gallery_1.webp',
    alt: 'Students brainstorming together during a workshop session (placeholder photo)',
    title: 'Strategy & Ideation Sprint',
    category: 'Workshops',
  },
  {
    id: 'gal-2',
    src: '/images/hero_workshop.webp',
    alt: 'Collaborative leadership roundtable session (placeholder photo)',
    title: 'Founders Roundtable',
    category: 'Community',
  },
  {
    id: 'gal-3',
    src: '/images/gallery_3.webp',
    alt: 'Student teams celebrating at a hackathon finale (placeholder photo)',
    title: 'Annual Hackathon Finale',
    category: 'Competitions',
  },
  {
    id: 'gal-4',
    src: '/images/hero_summit.webp',
    alt: 'Keynote auditorium presentation at a student summit (placeholder photo)',
    title: 'Keynote Auditorium Session',
    category: 'Summits',
  },
];

export const PLACEHOLDER_HERO_DECK = [
  {
    src: '/images/hero_workshop.webp',
    alt: 'Elite club leadership workshop session (placeholder photo)',
    title: 'Leadership Labs',
    caption: 'Click deck to cycle · 01 / 03',
  },
  {
    src: '/images/hero_summit.webp',
    alt: 'Elite annual leadership summit stage (placeholder photo)',
    title: 'Annual Summit',
    caption: 'Click deck to cycle · 02 / 03',
  },
  {
    src: '/images/gallery_3.webp',
    alt: 'Club members celebrating after hackathon (placeholder photo)',
    title: 'Hackathon Finals',
    caption: 'Click deck to cycle · 03 / 03',
  },
];

export const PLACEHOLDER_FACULTY: FacultyItem[] = [
  {
    name: 'Faculty Coordinator 1',
    role: 'Chief Advisor (Placeholder)',
    bio: 'Replace with your verified faculty advisor name, department, and mentorship role.',
  },
  {
    name: 'Faculty Coordinator 2',
    role: 'Faculty Mentor (Placeholder)',
    bio: 'Replace with your verified faculty mentor name, research focus, and club guidance.',
    accent: true,
  },
  {
    name: 'Faculty Coordinator 3',
    role: 'Program Chair (Placeholder)',
    bio: 'Replace with your verified program chair name and outreach responsibilities.',
  },
];

export const PLACEHOLDER_MENTORS: MentorItem[] = [
  {
    name: 'Mentor Name 01',
    role: 'Industry Advisor (Placeholder)',
    img: '/images/avatar_mentor_1.webp',
  },
  {
    name: 'Mentor Name 02',
    role: 'Alumni Founder (Placeholder)',
    img: '/images/avatar_exec_1.webp',
  },
  {
    name: 'Mentor Name 03',
    role: 'Design Mentor (Placeholder)',
    img: '/images/avatar_exec_3.webp',
  },
  {
    name: 'Mentor Name 04',
    role: 'Engineering Mentor (Placeholder)',
    img: '/images/avatar_exec_2.webp',
  },
];

const NOW_ISO = '2026-10-01T09:00:00.000Z';

const MEMBER_SEED_SPECS: Array<{
  order: number;
  name: string;
  slug: string;
  role: string;
  team_group: Member['team_group'];
  department: string;
  year: string;
  img: string;
  cutout?: string;
  tagline: string;
  skills: string[];
}> = [
  // 4 Executives (2026-27)
  {
    order: 1,
    name: 'Member 01 — President',
    slug: 'member-01',
    role: 'President',
    team_group: 'executive',
    department: 'Computer Science (Placeholder)',
    year: 'Final Year',
    img: '/images/avatar_exec_1.webp',
    cutout: '/images/avatar_exec_1_cutout.webp',
    tagline: 'Replace this placeholder with the President’s own motto.',
    skills: ['Leadership', 'Strategy', 'Public Speaking', 'Partnerships', 'Mentorship'],
  },
  {
    order: 2,
    name: 'Member 02 — Vice President',
    slug: 'member-02',
    role: 'Vice President',
    team_group: 'executive',
    department: 'Information Technology (Placeholder)',
    year: 'Third Year',
    img: '/images/avatar_exec_2.webp',
    tagline: 'Replace this placeholder with the Vice President’s tagline.',
    skills: ['Program Design', 'Mentorship', 'Community', 'Operations', 'Storytelling'],
  },
  {
    order: 3,
    name: 'Member 03 — General Secretary',
    slug: 'member-03',
    role: 'General Secretary',
    team_group: 'executive',
    department: 'Electronics & Comm. (Placeholder)',
    year: 'Third Year',
    img: '/images/avatar_exec_3.webp',
    tagline: 'Replace this placeholder with the General Secretary’s tagline.',
    skills: ['Operations', 'Documentation', 'Planning', 'Coordination', 'Teamwork'],
  },
  {
    order: 4,
    name: 'Member 04 — Treasurer',
    slug: 'member-04',
    role: 'Treasurer',
    team_group: 'executive',
    department: 'Management Studies (Placeholder)',
    year: 'Final Year',
    img: '/images/avatar_mentor_1.webp',
    tagline: 'Replace this placeholder with the Treasurer’s tagline.',
    skills: ['Budgeting', 'Sponsorships', 'Reporting', 'Negotiation', 'Strategy'],
  },

  // 6 Events Team members (05-10)
  {
    order: 5,
    name: 'Member 05 — Events Lead',
    slug: 'member-05',
    role: 'Events Lead',
    team_group: 'events',
    department: 'Computer Science (Placeholder)',
    year: 'Third Year',
    img: '/images/avatar_exec_2.webp',
    tagline: 'Placeholder profile for Events Team member 05.',
    skills: ['Event Logistics', 'Hospitality', 'Stage Management', 'Teamwork'],
  },
  {
    order: 6,
    name: 'Member 06 — Stage & Motion',
    slug: 'member-06',
    role: 'Stage & Motion',
    team_group: 'events',
    department: 'Media Studies (Placeholder)',
    year: 'Second Year',
    img: '/images/avatar_exec_1.webp',
    tagline: 'Placeholder profile for Events Team member 06.',
    skills: ['Production', 'Visual Cues', 'Scheduling', 'Communication'],
  },
  {
    order: 7,
    name: 'Member 07 — Sponsorships',
    slug: 'member-07',
    role: 'Sponsorships Coordinator',
    team_group: 'events',
    department: 'Business Admin (Placeholder)',
    year: 'Third Year',
    img: '/images/avatar_exec_3.webp',
    tagline: 'Placeholder profile for Events Team member 07.',
    skills: ['Partnerships', 'Outreach', 'Pitching', 'Negotiation'],
  },
  {
    order: 8,
    name: 'Member 08 — Speaker Curation',
    slug: 'member-08',
    role: 'Speaker Curation',
    team_group: 'events',
    department: 'Humanities (Placeholder)',
    year: 'Second Year',
    img: '/images/avatar_mentor_1.webp',
    tagline: 'Placeholder profile for Events Team member 08.',
    skills: ['Curation', 'Interviews', 'Research', 'Hospitality'],
  },
  {
    order: 9,
    name: 'Member 09 — Logistics',
    slug: 'member-09',
    role: 'Logistics Coordinator',
    team_group: 'events',
    department: 'Mechanical Eng. (Placeholder)',
    year: 'Second Year',
    img: '/images/avatar_exec_1.webp',
    tagline: 'Placeholder profile for Events Team member 09.',
    skills: ['Check-In Systems', 'Venue Ops', 'Time Management', 'Planning'],
  },
  {
    order: 10,
    name: 'Member 10 — Hospitality',
    slug: 'member-10',
    role: 'Hospitality Lead',
    team_group: 'events',
    department: 'Design (Placeholder)',
    year: 'First Year',
    img: '/images/avatar_exec_2.webp',
    tagline: 'Placeholder profile for Events Team member 10.',
    skills: ['Guest Experience', 'Communication', 'Coordination', 'Empathy'],
  },

  // 6 Tech & AI Team members (11-16)
  {
    order: 11,
    name: 'Member 11 — Tech Lead',
    slug: 'member-11',
    role: 'AI Systems Lead',
    team_group: 'tech',
    department: 'Computer Science (Placeholder)',
    year: 'Final Year',
    img: '/images/avatar_exec_1.webp',
    cutout: '/images/avatar_exec_1_cutout.webp',
    tagline: 'Placeholder profile for Tech & AI member 11.',
    skills: ['Software Dev', 'AI & Systems', 'Architecture', 'Problem Solving'],
  },
  {
    order: 12,
    name: 'Member 12 — Full-Stack',
    slug: 'member-12',
    role: 'Full-Stack Developer',
    team_group: 'tech',
    department: 'Computer Science (Placeholder)',
    year: 'Third Year',
    img: '/images/avatar_exec_3.webp',
    tagline: 'Placeholder profile for Tech & AI member 12.',
    skills: ['TypeScript', 'Web Apps', 'Databases', 'APIs'],
  },
  {
    order: 13,
    name: 'Member 13 — ML Engineer',
    slug: 'member-13',
    role: 'ML Engineer',
    team_group: 'tech',
    department: 'Data Science (Placeholder)',
    year: 'Third Year',
    img: '/images/avatar_mentor_1.webp',
    tagline: 'Placeholder profile for Tech & AI member 13.',
    skills: ['Python', 'Applied AI', 'Data Analysis', 'Workshops'],
  },
  {
    order: 14,
    name: 'Member 14 — Cloud & DevOps',
    slug: 'member-14',
    role: 'Cloud & DevOps',
    team_group: 'tech',
    department: 'Information Technology (Placeholder)',
    year: 'Second Year',
    img: '/images/avatar_exec_1.webp',
    tagline: 'Placeholder profile for Tech & AI member 14.',
    skills: ['CI/CD', 'Hosting', 'Security', 'Automation'],
  },
  {
    order: 15,
    name: 'Member 15 — Product Engineer',
    slug: 'member-15',
    role: 'Product Engineer',
    team_group: 'tech',
    department: 'Computer Science (Placeholder)',
    year: 'Second Year',
    img: '/images/avatar_exec_2.webp',
    tagline: 'Placeholder profile for Tech & AI member 15.',
    skills: ['Prototyping', 'Frontend', 'Accessibility', 'UX Engineering'],
  },
  {
    order: 16,
    name: 'Member 16 — Open Source',
    slug: 'member-16',
    role: 'Open Source Lead',
    team_group: 'tech',
    department: 'Computer Science (Placeholder)',
    year: 'Second Year',
    img: '/images/avatar_exec_3.webp',
    tagline: 'Placeholder profile for Tech & AI member 16.',
    skills: ['Git', 'Code Review', 'Documentation', 'Mentorship'],
  },

  // 5 Design & Media Team members (17-21)
  {
    order: 17,
    name: 'Member 17 — Brand Director',
    slug: 'member-17',
    role: 'Brand Director',
    team_group: 'design',
    department: 'Design (Placeholder)',
    year: 'Third Year',
    img: '/images/avatar_exec_2.webp',
    tagline: 'Placeholder profile for Design & Media member 17.',
    skills: ['Brand Identity', 'Typography', 'Art Direction', 'Figma'],
  },
  {
    order: 18,
    name: 'Member 18 — Motion Design',
    slug: 'member-18',
    role: 'Motion Designer',
    team_group: 'design',
    department: 'Animation & Media (Placeholder)',
    year: 'Second Year',
    img: '/images/avatar_exec_3.webp',
    tagline: 'Placeholder profile for Design & Media member 18.',
    skills: ['Motion Design', 'Video Editing', 'Visual Storytelling'],
  },
  {
    order: 19,
    name: 'Member 19 — UI/UX Lead',
    slug: 'member-19',
    role: 'UI/UX Lead',
    team_group: 'design',
    department: 'Design (Placeholder)',
    year: 'Third Year',
    img: '/images/avatar_mentor_1.webp',
    tagline: 'Placeholder profile for Design & Media member 19.',
    skills: ['UI/UX', 'Design Systems', 'Prototyping', 'User Research'],
  },
  {
    order: 20,
    name: 'Member 20 — Photography',
    slug: 'member-20',
    role: 'Photography Lead',
    team_group: 'design',
    department: 'Visual Arts (Placeholder)',
    year: 'Second Year',
    img: '/images/avatar_exec_1.webp',
    tagline: 'Placeholder profile for Design & Media member 20.',
    skills: ['Portraits', 'Event Photography', 'Color Grading'],
  },
  {
    order: 21,
    name: 'Member 21 — Editorial',
    slug: 'member-21',
    role: 'Editorial & Content',
    team_group: 'design',
    department: 'Literature (Placeholder)',
    year: 'First Year',
    img: '/images/avatar_exec_2.webp',
    tagline: 'Placeholder profile for Design & Media member 21.',
    skills: ['Editorial Writing', 'Copywriting', 'Newsletters', 'Research'],
  },

  // 5 Operations & PR Team members (22-26)
  {
    order: 22,
    name: 'Member 22 — Outreach Lead',
    slug: 'member-22',
    role: 'Outreach Lead',
    team_group: 'operations',
    department: 'Management Studies (Placeholder)',
    year: 'Third Year',
    img: '/images/avatar_exec_3.webp',
    tagline: 'Placeholder profile for Operations & PR member 22.',
    skills: ['Outreach', 'Community Building', 'Public Relations'],
  },
  {
    order: 23,
    name: 'Member 23 — Campus Relations',
    slug: 'member-23',
    role: 'Campus Relations',
    team_group: 'operations',
    department: 'Communications (Placeholder)',
    year: 'Second Year',
    img: '/images/avatar_exec_2.webp',
    tagline: 'Placeholder profile for Operations & PR member 23.',
    skills: ['Onboarding', 'Collaborations', 'Student Engagement'],
  },
  {
    order: 24,
    name: 'Member 24 — Partnerships',
    slug: 'member-24',
    role: 'Partnerships Lead',
    team_group: 'operations',
    department: 'Business Admin (Placeholder)',
    year: 'Third Year',
    img: '/images/avatar_exec_1.webp',
    tagline: 'Placeholder profile for Operations & PR member 24.',
    skills: ['Corporate Outreach', 'Workshops', 'Mentorship Pairing'],
  },
  {
    order: 25,
    name: 'Member 25 — Alumni Network',
    slug: 'member-25',
    role: 'Alumni Coordinator',
    team_group: 'operations',
    department: 'Economics (Placeholder)',
    year: 'Second Year',
    img: '/images/avatar_mentor_1.webp',
    tagline: 'Placeholder profile for Operations & PR member 25.',
    skills: ['Networking', 'Roundtables', 'Relationship Management'],
  },
  {
    order: 26,
    name: 'Member 26 — Community Growth',
    slug: 'member-26',
    role: 'Community Growth',
    team_group: 'operations',
    department: 'Communications (Placeholder)',
    year: 'First Year',
    img: '/images/avatar_exec_2.webp',
    tagline: 'Placeholder profile for Operations & PR member 26.',
    skills: ['Growth', 'Inclusive Culture', 'Peer Study Groups'],
  },
];

export const PLACEHOLDER_MEMBERS: Member[] = MEMBER_SEED_SPECS.map((spec) => ({
  id: `placeholder-member-${String(spec.order).padStart(2, '0')}`,
  name: spec.name,
  slug: spec.slug,
  role: spec.role,
  team_group: spec.team_group,
  tenure: '2026-27',
  department: spec.department,
  academic_year: spec.year,
  display_order: spec.order,
  tagline: spec.tagline,
  short_intro:
    'This is a placeholder member profile. Update name, designation, biography, department, social links, and photo from the Admin Dashboard once Supabase is connected.',
  biography:
    'Replace this placeholder biography with the member’s real journey, projects, contributions inside Elite, and areas of interest.\n\nEach of the 26 members has a permanent, shareable URL designed to showcase their leadership presence and work across the club.',
  verdict_title: 'Placeholder summary ready to be personalized.',
  verdict_subtitle: 'Editable by authorized Elite administrators.',
  highlight_line: 'Real biography and achievements will appear here once updated.',
  quote: '“Replace with a verified quote from this member.”',
  image_url: spec.img,
  cutout_image_url: spec.cutout ?? null,
  skills: spec.skills,
  social_links: {},
  stats: [
    { value: String(spec.order).padStart(2, '0'), label: 'Member Index' },
    { value: '2026', label: 'Tenure Cohort' },
    { value: spec.skills.length.toString().padStart(2, '0'), label: 'Listed Skills' },
    { value: '—', label: 'Events Led (TBA)' },
  ],
  is_published: true,
  is_featured: spec.order <= 4,
  created_at: NOW_ISO,
  updated_at: NOW_ISO,
}));

export const PLACEHOLDER_EVENTS: EventItem[] = [
  {
    id: 'placeholder-event-1',
    title: 'Sample Upcoming Flagship Summit (Placeholder)',
    slug: 'sample-upcoming-summit',
    summary:
      'Placeholder upcoming event matching the Stitch stacked event deck. Edit title, venue, date, poster, and registration link in Admin.',
    description:
      'This is a placeholder upcoming event demonstrating how Elite presents published events with a shareable URL, status badge, date, venue, brochure poster, and optional registration link.\n\nOnce Supabase is configured, administrators can create, update, publish, unpublish, mark completed, and delete events immediately without a GitHub commit or Netlify redeploy.',
    event_date: '2027-01-24T09:30:00.000Z',
    end_date: '2027-01-24T17:00:00.000Z',
    location: 'Main Auditorium (Placeholder Venue)',
    image_url: '/images/event_brochure.webp',
    registration_url: null,
    seats_label: 'Details TBA (Placeholder)',
    status: 'upcoming',
    is_featured: true,
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
  },
  {
    id: 'placeholder-event-2',
    title: 'Sample Ongoing Cohort Sprint (Placeholder)',
    slug: 'sample-ongoing-cohort',
    summary:
      'Placeholder ongoing program showing how active multi-week club initiatives appear under the Ongoing filter.',
    description:
      'Replace this placeholder with details about an active workshop series, mentorship cohort, or campus initiative currently underway.',
    event_date: '2026-12-01T14:00:00.000Z',
    end_date: '2027-01-15T17:00:00.000Z',
    location: 'Innovation Hub (Placeholder Venue)',
    image_url: '/images/hero_workshop.webp',
    registration_url: null,
    seats_label: 'In progress (Placeholder)',
    status: 'ongoing',
    is_featured: false,
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
  },
  {
    id: 'placeholder-event-3',
    title: 'Sample Completed Builders Event (Placeholder)',
    slug: 'sample-completed-builders',
    summary:
      'Placeholder past event illustrating how completed club events and recaps are archived under the Completed tab.',
    description:
      'Replace this placeholder with verified highlights, attendance numbers, speaker names, and photos from a completed Elite event.',
    event_date: '2026-09-22T10:00:00.000Z',
    end_date: null,
    location: 'Central Hall (Placeholder Venue)',
    image_url: '/images/gallery_3.webp',
    registration_url: null,
    seats_label: 'Completed (Placeholder)',
    status: 'completed',
    is_featured: false,
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
  },
];
