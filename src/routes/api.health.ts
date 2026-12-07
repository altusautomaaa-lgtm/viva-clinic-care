import { createFileRoute } from '@tanstack/react-router';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { createSupabaseFetch } from '@/integrations/supabase/fetch';

const TABLES = ['site_content', 'posts', 'categories', 'site_settings'] as const;

/**
 * Diagnóstico do banco: abra /api/health no site publicado.
 * Mostra quais variáveis existem (nunca os valores), a qual projeto Supabase o site está ligado
 * e quantas linhas públicas cada tabela devolve. Não expõe segredos.
 */
export const Route = createFileRoute('/api/health')({
  server: {
    handlers: {
      GET: async () => {
        const url = process.env['SUPABASE_URL'];
        const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
        const report: Record<string, unknown> = {
          variaveis: {
            SUPABASE_URL: Boolean(url),
            SUPABASE_PUBLISHABLE_KEY: Boolean(key),
            VITE_SUPABASE_URL: Boolean(process.env['VITE_SUPABASE_URL']),
            VITE_SUPABASE_PUBLISHABLE_KEY: Boolean(process.env['VITE_SUPABASE_PUBLISHABLE_KEY']),
          },
          projeto_supabase: null,
          tabelas: {},
          conteudo: 'reserva (site embutido)',
          dica: '',
        };
        if (!url || !key) {
          report['dica'] =
            'Cadastre SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY na Vercel (Settings > Environment Variables, ambiente Production) e faça Redeploy.';
        } else {
          try {
            report['projeto_supabase'] = new URL(url).hostname.split('.')[0];
          } catch {
            report['projeto_supabase'] = 'URL inválida';
          }
          const db = createClient<Database>(url, key, {
            global: { fetch: createSupabaseFetch(key) },
            auth: { persistSession: false, autoRefreshToken: false },
          });
          const tabelas: Record<string, unknown> = {};
          for (const table of TABLES) {
            try {
              const { count, error } = await db.from(table).select('*', { count: 'exact', head: true });
              tabelas[table] = error ? { erro: error.message } : { linhas_visiveis: count ?? 0 };
            } catch (error) {
              tabelas[table] = { erro: error instanceof Error ? error.message : 'falha de rede' };
            }
          }
          report['tabelas'] = tabelas;
          const content = tabelas['site_content'] as { linhas_visiveis?: number };
          report['conteudo'] = content.linhas_visiveis ? 'banco' : 'reserva (banco vazio ou com erro)';
          report['dica'] = content.linhas_visiveis
            ? 'Tudo certo: o site está lendo o banco.'
            : 'O site abre com o conteúdo de reserva. Rode supabase/tudo-em-um.sql no SQL Editor desse projeto para usar o banco.';
        }
        return new Response(JSON.stringify(report, null, 2), {
          headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
        });
      },
    },
  },
});
