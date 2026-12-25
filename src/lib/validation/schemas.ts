import { z } from 'zod';
import { safeUrl, slugify } from '@/lib/utils/security';

const optionalSafeHttpUrl = z
  .string()
  .trim()
  .max(500)
  .optional()
  .nullable()
  .transform((val) => {
    if (!val) return null;
    return safeUrl(val, { allowRelative: false });
  })
  .refine((val) => val === null || val.startsWith('http://') || val.startsWith('https://'), {
    message: 'Must be a valid http:// or https:// URL',
  });

const optionalSafeImageUrl = z
  .string()
  .trim()
  .max(500)
  .optional()
  .nullable()
  .transform((val) => {
    if (!val) return null;
    return safeUrl(val, { allowRelative: true });
  });

const optionalEmail = z
  .string()
  .trim()
  .max(180)
  .optional()
  .nullable()
  .transform((val) => (val ? val : null))
  .refine((val) => val === null || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
    message: 'Enter a valid email address',
  });

export const slugSchema = z
  .string()
  .trim()
  .transform((val) => slugify(val))
  .refine((val) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(val) && val.length >= 2, {
    message: 'Slug must contain at least 2 lowercase letters, numbers, or hyphens',
  });

export const memberInputSchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(120),
  slug: slugSchema,
  role: z.string().trim().min(2, 'Designation is required').max(120),
  team_group: z.enum(['executive', 'events', 'tech', 'design', 'operations']).default('events'),
  tenure: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}$/, 'Use tenure format like 2026-27')
    .default('2026-27'),
  department: z
    .string()
    .trim()
    .max(120)
    .optional()
    .nullable()
    .transform((v) => v || null),
  academic_year: z
    .string()
    .trim()
    .max(60)
    .optional()
    .nullable()
    .transform((v) => v || null),
  display_order: z.coerce.number().int().min(0).max(999).default(0),
  tagline: z
    .string()
    .trim()
    .max(200)
    .optional()
    .nullable()
    .transform((v) => v || null),
  short_intro: z
    .string()
    .trim()
    .max(400)
    .optional()
    .nullable()
    .transform((v) => v || null),
  biography: z
    .string()
    .trim()
    .max(5000)
    .optional()
    .nullable()
    .transform((v) => v || null),
  verdict_title: z
    .string()
    .trim()
    .max(200)
    .optional()
    .nullable()
    .transform((v) => v || null),
  verdict_subtitle: z
    .string()
    .trim()
    .max(200)
    .optional()
    .nullable()
    .transform((v) => v || null),
  highlight_line: z
    .string()
    .trim()
    .max(220)
    .optional()
    .nullable()
    .transform((v) => v || null),
  quote: z
    .string()
    .trim()
    .max(260)
    .optional()
    .nullable()
    .transform((v) => v || null),
  image_url: optionalSafeImageUrl,
  cutout_image_url: optionalSafeImageUrl,
  skills: z
    .string()
    .optional()
    .default('')
    .transform((raw) =>
      raw
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0 && s.length <= 48)
        .slice(0, 16),
    ),
  social_linkedin: optionalSafeHttpUrl,
  social_github: optionalSafeHttpUrl,
  social_instagram: optionalSafeHttpUrl,
  social_website: optionalSafeHttpUrl,
  social_email: optionalEmail,
  is_published: z.boolean().default(false),
  is_featured: z.boolean().default(false),
});

export const eventInputSchema = z.object({
  title: z.string().trim().min(2, 'Title is required').max(160),
  slug: slugSchema,
  summary: z
    .string()
    .trim()
    .max(300)
    .optional()
    .nullable()
    .transform((v) => v || null),
  description: z.string().trim().min(10, 'Description must be at least 10 characters').max(8000),
  event_date: z
    .string()
    .trim()
    .min(1, 'Event date is required')
    .refine((v) => !Number.isNaN(new Date(v).getTime()), 'Enter a valid date and time')
    .transform((v) => new Date(v).toISOString()),
  end_date: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || !Number.isNaN(new Date(v).getTime()), 'Enter a valid end date')
    .transform((v) => (v ? new Date(v).toISOString() : null)),
  location: z.string().trim().min(2, 'Venue/location is required').max(200),
  image_url: optionalSafeImageUrl,
  registration_url: optionalSafeHttpUrl,
  seats_label: z
    .string()
    .trim()
    .max(80)
    .optional()
    .nullable()
    .transform((v) => v || null),
  status: z.enum(['draft', 'upcoming', 'ongoing', 'completed']).default('draft'),
  is_featured: z.boolean().default(false),
});

export const contactInputSchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().max(180).pipe(z.email('Please enter a valid email address')),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(3000),
  website: z.string().max(0).optional().default(''), // Honeypot field
});

export const loginInputSchema = z.object({
  email: z.string().trim().max(180).pipe(z.email('Enter a valid email address')),
  password: z.string().min(6, 'Password is required').max(200),
});
