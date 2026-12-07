import { createMiddleware } from '@tanstack/react-start'
import { supabase } from './client'

// Must be registered as a global `functionMiddleware` in `src/start.ts`; otherwise
// the browser never attaches the bearer token to serverFn RPCs.
export const attachSupabaseAuth = createMiddleware({ type: 'function' }).client(
  async ({ next }) => {
    let headers: Record<string, string> = {}
    try {
      const { data } = await supabase.auth.getSession()
      const token = data.session?.access_token
      if (token) headers = { Authorization: `Bearer ${token}` }
    } catch {
      // Supabase is not configured in the browser (missing VITE_SUPABASE_* at build time).
      // Public content does not need a session, so continue without a token.
    }
    return next({ headers })
  },
)
