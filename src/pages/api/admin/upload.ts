import type { APIRoute } from 'astro';
import { randomUUID } from 'node:crypto';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { detectImageMime, extensionForMime, isSameOrigin } from '@/lib/utils/security';

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export const POST: APIRoute = async ({ request, cookies, url }) => {
  if (!isSameOrigin(request, url)) {
    return new Response(JSON.stringify({ error: 'Invalid request origin.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return new Response(JSON.stringify({ error: 'Expected multipart form upload.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const file = formData.get('file');
  const folderRaw = String(formData.get('folder') || 'uploads');
  const folder = folderRaw === 'members' || folderRaw === 'events' ? folderRaw : 'uploads';

  if (!(file instanceof File)) {
    return new Response(JSON.stringify({ error: 'No image file provided.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (file.size === 0 || file.size > MAX_BYTES) {
    return new Response(JSON.stringify({ error: 'Image must be smaller than 5 MB.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const detectedMime = detectImageMime(bytes);
  if (!detectedMime) {
    return new Response(
      JSON.stringify({ error: 'Only valid JPEG, PNG, or WebP images are permitted.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const supabase = createSupabaseServerClient(request, cookies);
  if (!supabase) {
    return new Response(JSON.stringify({ error: 'Storage service unavailable.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const ext = extensionForMime(detectedMime);
  const objectPath = `${folder}/${randomUUID()}.${ext}`;

  const { error } = await supabase.storage.from('elite-media').upload(objectPath, bytes, {
    contentType: detectedMime,
    cacheControl: '31536000',
    upsert: false,
  });

  if (error) {
    console.error('Storage upload failed:', error.message);
    return new Response(JSON.stringify({ error: 'Image upload failed.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { data: publicData } = supabase.storage.from('elite-media').getPublicUrl(objectPath);
  return new Response(JSON.stringify({ url: publicData.publicUrl, path: objectPath }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};
