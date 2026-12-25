export type TeamGroup = 'executive' | 'events' | 'tech' | 'design' | 'operations';
export type EventStatus = 'draft' | 'upcoming' | 'ongoing' | 'completed';

export interface MemberSocialLinks {
  linkedin?: string;
  github?: string;
  instagram?: string;
  email?: string;
  website?: string;
}

export interface MemberStatItem {
  value: string;
  label: string;
}

export interface Member {
  id: string;
  name: string;
  slug: string;
  role: string;
  team_group: TeamGroup;
  tenure: string;
  department: string | null;
  academic_year: string | null;
  display_order: number;
  tagline: string | null;
  short_intro: string | null;
  biography: string | null;
  verdict_title: string | null;
  verdict_subtitle: string | null;
  highlight_line: string | null;
  quote: string | null;
  image_url: string | null;
  cutout_image_url: string | null;
  skills: string[];
  social_links: MemberSocialLinks;
  stats: MemberStatItem[];
  is_published: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  description: string;
  event_date: string;
  end_date: string | null;
  location: string;
  image_url: string | null;
  registration_url: string | null;
  seats_label: string | null;
  status: EventStatus;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  message: string;
  created_at: string;
}

export const TEAM_GROUP_LABELS: Record<TeamGroup, string> = {
  executive: 'Executives',
  events: 'Events Team',
  tech: 'Tech & AI',
  design: 'Design & Media',
  operations: 'Operations & PR',
};

export const EVENT_STATUS_LABELS: Record<EventStatus, string> = {
  draft: 'Draft',
  upcoming: 'Upcoming',
  ongoing: 'Ongoing',
  completed: 'Completed',
};
