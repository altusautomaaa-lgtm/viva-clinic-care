import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { createSupabaseFetch } from '@/integrations/supabase/fetch';
import { FALLBACK_CONTENT } from '@/lib/fallback-content';

function client() {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('Missing SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY (see .env.example).');
  return createClient<Database>(url, key, {
    global: { fetch: createSupabaseFetch(key) },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Published posts of the built-in fallback content. */
function fallbackPosts() {
  const now = Date.now();
  return FALLBACK_CONTENT.posts.filter(
    (p) => p.status === 'published' && (!p.published_at || new Date(p.published_at).getTime() <= now),
  );
}

function fallbackAll() {
  return { ...FALLBACK_CONTENT, posts: fallbackPosts() };
}

/**
 * Public site content. The database always wins; the built-in fallback is used only for a group
 * (settings, specialties, posts, categories) that is empty, or for everything if the database is
 * not configured/reachable. Problems are logged on the server and visible at /api/health.
 */
export const getPublicContent = createServerFn({ method: 'GET' }).handler(async () => {
  let db: ReturnType<typeof client>;
  try {
    db = client();
  } catch (error) {
    console.error('[getPublicContent] using fallback content:', error instanceof Error ? error.message : error);
    return fallbackAll();
  }
  try {
    const nowIso = new Date().toISOString();
    const [settings, content, posts, categories] = await Promise.all([
      db.from('site_settings').select('*'),
      db.from('site_content').select('*').eq('published', true).order('sort_order'),
      db
        .from('posts')
        .select('*')
        .or(
          `and(status.eq.published,or(published_at.is.null,published_at.lte.${nowIso})),and(status.eq.scheduled,published_at.lte.${nowIso})`,
        )
        .order('published_at', { ascending: false }),
      db.from('categories').select('*').order('sort_order'),
    ]);
    for (const [name, res] of Object.entries({ settings, content, posts, categories })) {
      if (res.error) console.error(`[getPublicContent] ${name}:`, res.error.message);
    }
    return {
      settings: settings.data?.length ? settings.data : FALLBACK_CONTENT.settings,
      content: content.data?.length ? content.data : FALLBACK_CONTENT.content,
      posts: posts.data?.length ? posts.data : fallbackPosts(),
      categories: categories.data?.length ? categories.data : FALLBACK_CONTENT.categories,
    };
  } catch (error) {
    console.error('[getPublicContent] request failed, using fallback content:', error);
    return fallbackAll();
  }
});

export const getPublicPost = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug)
  .handler(async ({ data }) => {
    const fromFallback = () => fallbackPosts().find((p) => p.slug === data) ?? null;
    let db: ReturnType<typeof client>;
    try {
      db = client();
    } catch (error) {
      console.error('[getPublicPost] using fallback content:', error instanceof Error ? error.message : error);
      return fromFallback();
    }
    try {
      const { data: post, error } = await db.from('posts').select('*').eq('slug', data).maybeSingle();
      if (error) console.error('[getPublicPost]', error.message);
      if (!post) {
        // Fallback only when the database has no posts at all (not yet populated or unreachable).
        const { count } = await db.from('posts').select('id', { count: 'exact', head: true });
        return count ? null : fromFallback();
      }
      if (
        (post.status !== 'published' && post.status !== 'scheduled') ||
        (post.published_at && new Date(post.published_at) > new Date())
      )
        return null;
      return post;
    } catch (error) {
      console.error('[getPublicPost] request failed, using fallback content:', error);
      return fromFallback();
    }
  });
