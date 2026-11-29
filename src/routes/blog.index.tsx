import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { ContactStrip, InnerHero, useSite } from '@/components/site';
import { ArticleCard, FeaturedCard } from '@/components/blog';
import { normalize } from '@/lib/blog';
import { metadata } from '@/lib/site';

const PAGE_SIZE = 9;

export const Route = createFileRoute('/blog/')({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } =>
    typeof search['categoria'] === 'string' && search['categoria'] ? { categoria: search['categoria'] } : {},
  head: () =>
    metadata(
      'Blog de saúde e bem-estar',
      'Conteúdos da VivaMed sobre saúde, odontologia, prevenção e bem-estar.',
      '/blog',
    ),
  component: Blog,
});

function Blog() {
  const { data, isLoading } = useSite();
  const { categoria } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const cat = categoria ?? 'Todos';
  const posts = data?.posts ?? [];
  const categories = (data?.categories ?? []).filter((c) => posts.some((p) => p.category === c.name));

  const needle = normalize(query.trim());
  const filtered = posts.filter(
    (p) =>
      (cat === 'Todos' || p.category === cat) &&
      (!needle || normalize(`${p.title} ${p.subtitle} ${p.category}`).includes(needle)),
  );
  const featured = cat === 'Todos' && !needle ? filtered[0] : undefined;
  const list = featured ? filtered.slice(1) : filtered;
  const shown = list.slice(0, visible);

  const pick = (name: string) => {
    setVisible(PAGE_SIZE);
    void navigate({ search: name === 'Todos' ? {} : { categoria: name }, replace: true });
  };

  return (
    <>
      <InnerHero
        eyebrow="Blog"
        title="Conversas sobre o que importa: você."
        description="Saúde, cuidado e bem-estar em conteúdos para acompanhar o seu dia a dia."
      />
      <section className="section section-white bl-section">
        <div className="container-wide">
          <div className="bl-toolbar">
            <div className="bl-chips" role="group" aria-label="Filtrar por categoria">
              {['Todos', ...categories.map((c) => c.name)].map((name) => (
                <button key={name} type="button" className="bl-chip" aria-pressed={cat === name} onClick={() => pick(name)}>
                  {name}
                </button>
              ))}
            </div>
            <label className="bl-search">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                aria-label="Buscar artigos"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
                placeholder="Buscar artigos"
              />
            </label>
          </div>

          {isLoading ? (
            <div className="bl-grid" aria-busy="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="bl-skeleton" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="bl-empty">
              <h2>Nenhum artigo encontrado</h2>
              <p>
                {posts.length === 0
                  ? 'Em breve teremos novos conteúdos por aqui.'
                  : 'Tente outra categoria ou outro termo de busca.'}
              </p>
              {posts.length > 0 && (
                <button
                  type="button"
                  className="bl-chip"
                  onClick={() => {
                    setQuery('');
                    pick('Todos');
                  }}
                >
                  Ver todos os artigos
                </button>
              )}
            </div>
          ) : (
            <>
              {featured && <FeaturedCard post={featured} />}
              {shown.length > 0 && (
                <>
                  {featured && <h2 className="bl-list-title">Mais artigos</h2>}
                  <div className="bl-grid">
                    {shown.map((p) => (
                      <ArticleCard key={p.id} post={p} />
                    ))}
                  </div>
                </>
              )}
              {list.length > visible && (
                <div className="bl-loadmore">
                  <button type="button" className="bl-chip" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                    Mostrar mais artigos
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
      <ContactStrip />
    </>
  );
}
