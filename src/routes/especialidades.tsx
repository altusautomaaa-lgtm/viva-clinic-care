import { createFileRoute } from '@tanstack/react-router';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ContactStrip, EmptyContent, InnerHero, SectionHeading, useSite, useWhatsApp } from '@/components/site';
import { commonDetail, SpecialtyIcon, specialtyAnchor } from '@/components/specialties';
import { instagram, metadata } from '@/lib/site';
import consultation from '@/assets/consultation.jpg.asset.json';

export const Route = createFileRoute('/especialidades')({
  head: () =>
    metadata(
      'Especialidades médicas',
      'Consulte os atendimentos e especialidades médicas da VivaMed em Nova Iguaçu.',
      '/especialidades',
    ),
  component: Specialties,
});

const STEPS = [
  ['1', 'Escolha o atendimento', 'Veja abaixo a especialidade que você procura.'],
  ['2', 'Fale com a nossa equipe', 'Chame pelo WhatsApp para consultar horários e disponibilidade.'],
  ['3', 'Seja atendido perto de casa', 'Atendimento em Comendador Soares, Nova Iguaçu.'],
] as const;

function Specialties() {
  const { data } = useSite();
  const whatsapp = useWhatsApp();
  const items = data?.content.filter((x) => x.section === 'specialties') ?? [];
  const link = whatsapp ?? instagram;
  const shared = commonDetail(items);

  return (
    <>
      <InnerHero
        eyebrow="Especialidades"
        title="Atenção à sua saúde, em cada etapa."
        description="Converse com nossa equipe para saber quais especialidades estão disponíveis."
        image={consultation.url}
        imagePosition="center 14%"
      />
      <section className="section section-white">
        <div className="container-wide">
          <SectionHeading
            eyebrow="ATENDIMENTOS"
            title="Nossas especialidades"
            description="Do clínico geral aos cuidados específicos de cada fase da vida, tudo em um só lugar."
          />
          {shared && (
            <p className="spec-note">
              <MessageCircle size={18} aria-hidden="true" />
              <span>{shared}</span>
              <a href={link} target="_blank" rel="noopener noreferrer">
                {whatsapp ? 'Falar pelo WhatsApp' : 'Falar pelo Instagram'} <ArrowRight size={15} />
              </a>
            </p>
          )}
          {items.length ? (
            <div className="spec-grid">
              {items.map((x) => (
                <article className="spec-card" id={specialtyAnchor(x.title)} key={x.id}>
                  {x.image_url ? (
                    <img src={x.image_url} alt={x.title} loading="lazy" className="spec-photo" />
                  ) : (
                    <SpecialtyIcon title={x.title} />
                  )}
                  <h3>{x.title}</h3>
                  <p>{x.body}</p>
                  {x.detail && x.detail !== shared && <p className="spec-detail">{x.detail}</p>}
                  <a className="spec-link" href={link} target="_blank" rel="noopener noreferrer">
                    {whatsapp ? 'Agendar atendimento' : 'Falar pelo Instagram'} <ArrowRight size={15} />
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <EmptyContent text="Estamos atualizando a lista de especialidades. Entre em contato para confirmar os atendimentos disponíveis." />
          )}
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-wide">
          <SectionHeading eyebrow="COMO FUNCIONA" title="Agendar é simples" />
          <ol className="spec-steps">
            {STEPS.map(([n, title, text]) => (
              <li key={n}>
                <span>{n}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactStrip />
    </>
  );
}
