import { createFileRoute, Link } from '@tanstack/react-router';
import { useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { getPublicPost } from '@/lib/content.functions';
import { formatDate, prepareBody, readingTime } from '@/lib/blog';
import { metadata } from '@/lib/site';
import { useSite, WhatsAppCTA } from '@/components/site';
import {
  ArticleCard,
  initials,
  PostCover,
  ReadingProgress,
  ShareRow,
  TableOfContents,
} from '@/components/blog';

export const Route = createFileRoute('/blog/$slug')({
  loader: async ({ params }) => getPublicPost({ data: params.slug }),
  head: ({ loaderData, params }) => {
    const base = metadata(
      loaderData?.seo_title || loaderData?.title || 'Artigo não encontrado',
      loaderData?.meta_description || loaderData?.subtitle || 'Conteúdo da VivaMed.',
      `/blog/${params.slug}`,
    );
    if (!loaderData) return base;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: loaderData.title,
      description: loaderData.meta_description || loaderData.subtitle,
      author: { '@type': 'Organization', name: loaderData.author },
      publisher: { '@type': 'Organization', name: 'VivaMed' },
      datePublished: loaderData.published_at ?? undefined,
      dateModified: loaderData.updated_at,
      articleSection: loaderData.category,
      inLanguage: 'pt-BR',
    };
    return { ...base, scripts: [{ type: 'application/ld+json', children: JSON.stringify(jsonLd) }] };
  },
  component: PostPage,
});

function PostPage() {
  const post = Route.useLoaderData();
  const { data } = useSite();
  const prepared = useMemo(() => (post ? prepareBody(post.body) : { html: '', toc: [] }), [post]);

  if (!post) {
    return (
      <section className="section section-white">
        <div className="container-wide bl-notfound">
          <p className="eyebrow">Blog</p>
          <h1>Artigo não encontrado</h1>
          <p>O endereço pode ter mudado ou o artigo ainda não foi publicado.</p>
          <Link to="/blog" className="text-link">
            <ArrowLeft size={15} /> Voltar para o blog
          </Link>
        </div>
      </section>
    );
  }

  const others = (data?.posts ?? []).filter((p) => p.id !== post.id);
  const related = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 3);

  return (
    <>
      <ReadingProgress />
      <article>
        <header className="bl-post-hero">
          <div className="container-wide bl-post-hero-inner">
            <nav className="breadcrumb" aria-label="Caminho">
              <Link to="/">Início</Link>
              <span>/</span>
              <Link to="/blog">Blog</Link>
              <span>/</span>
              <span>{post.category}</span>
            </nav>
            <Link to="/blog" search={{ categoria: post.category }} className="bl-tag bl-tag-link">
              {post.category}
            </Link>
            <h1>{post.title}</h1>
            <p className="bl-post-subtitle">{post.subtitle}</p>
            <div className="bl-byline">
              <span className="bl-avatar" aria-hidden="true">
                {initials(post.author)}
              </span>
              <div>
                <strong>{post.author}</strong>
                <span>
                  {post.published_at ? `${formatDate(post.published_at, true)} · ` : ''}
                  {readingTime(post.body)} min de leitura
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="container-wide bl-post-cover">
          <PostCover post={post} eager />
        </div>

        <div className="container-wide bl-post-layout">
          <div className="bl-post-main">
            <div className="article-prose" dangerouslySetInnerHTML={{ __html: prepared.html }} />
            <ShareRow title={post.title} />
            <aside className="bl-cta">
              <div>
                <p className="eyebrow">Cuidado com acompanhamento</p>
                <h2>Quer conversar com um profissional da VivaMed?</h2>
                <p>Fale com a nossa equipe pelo WhatsApp e agende o seu atendimento em Comendador Soares.</p>
              </div>
              <WhatsAppCTA className="bl-cta-btn" />
            </aside>
            <p className="article-disclaimer">
              Este conteúdo tem caráter informativo e não substitui uma avaliação individual por um profissional de
              saúde. Em caso de sintomas ou dúvidas, procure atendimento médico ou odontológico.
            </p>
          </div>
          <aside className="bl-post-aside">
            <TableOfContents items={prepared.toc} />
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section section-soft">
          <div className="container-wide">
            <h2 className="bl-related-title">Continue lendo</h2>
            <div className="bl-grid">
              {related.map((p) => (
                <ArticleCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
