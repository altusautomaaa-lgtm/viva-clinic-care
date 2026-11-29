import { Link } from '@tanstack/react-router';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowRight,
  Check,
  FlaskConical,
  HeartPulse,
  Leaf,
  Lightbulb,
  Link2,
  MessageCircle,
  ShieldCheck,
  Smile,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';
import { formatDate, readingTime, type Post, type TocItem } from '@/lib/blog';

const CATEGORY_STYLE: Record<string, { icon: LucideIcon; hue: number }> = {
  'Saúde': { icon: HeartPulse, hue: 158 },
  Odontologia: { icon: Smile, hue: 196 },
  'Prevenção': { icon: ShieldCheck, hue: 172 },
  'Bem-estar': { icon: Leaf, hue: 138 },
  Exames: { icon: FlaskConical, hue: 212 },
  'Dicas de saúde': { icon: Lightbulb, hue: 150 },
};
const FALLBACK_STYLE = { icon: Stethoscope, hue: 160 };

export function PostCover({ post, eager = false }: { post: Pick<Post, 'cover_url' | 'category'>; eager?: boolean }) {
  if (post.cover_url) {
    return (
      <div className="bl-cover">
        <img src={post.cover_url} alt="" loading={eager ? 'eager' : 'lazy'} />
      </div>
    );
  }
  const style = CATEGORY_STYLE[post.category] ?? FALLBACK_STYLE;
  const Icon = style.icon;
  return (
    <div className="bl-cover bl-cover-fallback" style={{ '--hue': style.hue } as CSSProperties} aria-hidden="true">
      <span className="bl-cover-ring">
        <Icon size={34} strokeWidth={1.5} />
      </span>
      <span className="bl-cover-label">{post.category}</span>
    </div>
  );
}

export function PostMeta({ post }: { post: Pick<Post, 'category' | 'published_at' | 'body'> }) {
  return (
    <p className="bl-meta">
      <span className="bl-tag">{post.category}</span>
      {post.published_at && <span>{formatDate(post.published_at)}</span>}
      <span>{readingTime(post.body)} min de leitura</span>
    </p>
  );
}

export function ArticleCard({ post }: { post: Post }) {
  return (
    <Link to="/blog/$slug" params={{ slug: post.slug }} className="bl-card">
      <PostCover post={post} />
      <div className="bl-card-body">
        <PostMeta post={post} />
        <h3>{post.title}</h3>
        <p>{post.subtitle}</p>
        <span className="bl-more">
          Ler artigo <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  );
}

export function FeaturedCard({ post }: { post: Post }) {
  return (
    <Link to="/blog/$slug" params={{ slug: post.slug }} className="bl-featured">
      <PostCover post={post} eager />
      <div className="bl-featured-body">
        <p className="eyebrow">Em destaque</p>
        <PostMeta post={post} />
        <h2>{post.title}</h2>
        <p className="bl-featured-sub">{post.subtitle}</p>
        <span className="bl-more">
          Ler artigo <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  );
}

export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, el.scrollTop / total)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="bl-progress" aria-hidden="true">
      <div ref={bar} />
    </div>
  );
}

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');
  useEffect(() => {
    if (items.length === 0) return;
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0];
        if (first) setActive(first.target.id);
      },
      { rootMargin: '-110px 0px -65% 0px', threshold: 0 },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);
  if (items.length < 2) return null;
  return (
    <nav className="bl-toc" aria-label="Neste artigo">
      <p className="bl-toc-title">Neste artigo</p>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className={active === item.id ? 'is-active' : ''}>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ShareRow({ title }: { title: string }) {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);
  useEffect(() => setUrl(window.location.href), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copie o link:', url);
    }
  };
  return (
    <div className="bl-share">
      <span>Compartilhar</span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(url ? `${title} ${url}` : title)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={15} /> WhatsApp
      </a>
      <button type="button" onClick={copy}>
        {copied ? <Check size={15} /> : <Link2 size={15} />} {copied ? 'Link copiado' : 'Copiar link'}
      </button>
    </div>
  );
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
