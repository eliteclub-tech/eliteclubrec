export interface SupabaseConfig {
  url: string;
  publishableKey: string;
  isConfigured: boolean;
}

export function getSupabaseConfig(): SupabaseConfig {
  const url = (import.meta.env.PUBLIC_SUPABASE_URL || process.env.PUBLIC_SUPABASE_URL || '').trim();
  const publishableKey = (
    import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();

  const isConfigured = Boolean(
    url &&
    publishableKey &&
    (url.startsWith('https://') ||
      url.startsWith('http://localhost') ||
      url.startsWith('http://127.0.0.1')),
  );

  return { url, publishableKey, isConfigured };
}

export function getSiteUrl(fallbackOrigin?: string): string {
  const configured = (import.meta.env.SITE_URL || process.env.SITE_URL || '').trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  if (fallbackOrigin) {
    return fallbackOrigin.replace(/\/+$/, '');
  }
  return 'https://eliteclub-rec.vercel.app';
}
