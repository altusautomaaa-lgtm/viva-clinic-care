import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { createSupabaseFetch } from '@/integrations/supabase/fetch';

function client() {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('Missing SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY (see .env.example).');
  return createClient<Database>(url, key, {
    global: { fetch: createSupabaseFetch(key) },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
export const getPublicContent = createServerFn({ method: 'GET' }).handler(async () => {
  const db = client();
  const [settings, content, posts, categories] = await Promise.all([
    db.from('site_settings').select('*'), db.from('site_content').select('*').eq('published', true).order('sort_order'),
    db.from('posts').select('*').or(`and(status.eq.published,or(published_at.is.null,published_at.lte.${new Date().toISOString()})),and(status.eq.scheduled,published_at.lte.${new Date().toISOString()})`).order('published_at', { ascending: false }),
    db.from('categories').select('*').order('sort_order')
  ]);
  for (const [name, res] of Object.entries({ settings, content, posts, categories })) {
    if (res.error) console.error(`[getPublicContent] ${name}:`, res.error.message);
  }
  return { settings: settings.data ?? [], content: content.data ?? [], posts: posts.data ?? [], categories: categories.data ?? [] };
});
export const getPublicPost = createServerFn({ method: 'GET' }).validator((slug: string) => slug).handler(async ({ data }) => {
  const { data: post, error } = await client().from('posts').select('*').eq('slug', data).maybeSingle();
  if (error) console.error('[getPublicPost]', error.message);
  if (!post || (post.status !== 'published' && post.status !== 'scheduled') || (post.published_at && new Date(post.published_at) > new Date())) return null;
  return post;
});
