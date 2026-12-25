import { describe, expect, it } from 'vitest';
import { contactInputSchema, eventInputSchema, memberInputSchema } from '@/lib/validation/schemas';
import { PLACEHOLDER_MEMBERS } from '@/lib/data/placeholders';

describe('placeholder dataset contract', () => {
  it('contains exactly 26 published member profiles with unique slugs', () => {
    expect(PLACEHOLDER_MEMBERS).toHaveLength(26);
    const slugs = new Set(PLACEHOLDER_MEMBERS.map((m) => m.slug));
    expect(slugs.size).toBe(26);
    expect(PLACEHOLDER_MEMBERS.every((m) => m.is_published)).toBe(true);
  });
});

describe('memberInputSchema', () => {
  it('accepts valid member input and parses comma-separated skills', () => {
    const result = memberInputSchema.safeParse({
      name: 'Alex Rivera',
      slug: 'Alex Rivera',
      role: 'Vice President',
      team_group: 'executive',
      tenure: '2026-27',
      skills: 'Leadership, Strategy, Public Speaking',
      social_linkedin: 'https://linkedin.com/in/alex-rivera',
      is_published: true,
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.slug).toBe('alex-rivera');
      expect(result.data.skills).toEqual(['Leadership', 'Strategy', 'Public Speaking']);
    }
  });

  it('rejects invalid tenure format and unsafe social URLs', () => {
    const result = memberInputSchema.safeParse({
      name: 'Alex Rivera',
      slug: 'alex-rivera',
      role: 'Lead',
      tenure: '2026',
      social_website: 'javascript:alert(1)',
    });
    expect(result.success).toBe(false);
  });
});

describe('eventInputSchema', () => {
  it('validates event payloads and coerces dates to ISO strings', () => {
    const result = eventInputSchema.safeParse({
      title: 'Leadership Workshop',
      slug: 'leadership-workshop',
      description: 'A hands-on leadership session for student coordinators.',
      event_date: '2027-02-15T10:00',
      location: 'Innovation Hall',
      status: 'upcoming',
      registration_url: 'https://example.org/register',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.event_date).toContain('2027-02-15');
    }
  });
});

describe('contactInputSchema', () => {
  it('rejects short messages and catches filled honeypot', () => {
    expect(
      contactInputSchema.safeParse({
        full_name: 'Sam',
        email: 'sam@university.edu',
        message: 'hi',
      }).success,
    ).toBe(false);

    expect(
      contactInputSchema.safeParse({
        full_name: 'Bot',
        email: 'bot@spam.example',
        message: 'Spam message long enough to pass min length',
        website: 'https://spam.example',
      }).success,
    ).toBe(false);
  });
});
