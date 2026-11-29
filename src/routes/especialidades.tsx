import { createFileRoute } from '@tanstack/react-router';
import {
  Activity,
  ArrowRight,
  Baby,
  Droplets,
  FlaskConical,
  HeartPulse,
  Ribbon,
  ScanFace,
  Smile,
  Sparkles,
  Stethoscope,
  Venus,
  Dumbbell,
  Dna,
  type LucideIcon,
} from 'lucide-react';
import { ContactStrip, EmptyContent, InnerHero, SectionHeading, useSite, useWhatsApp } from '@/components/site';
import { normalize } from '@/lib/blog';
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

const ICONS: [string, LucideIcon][] = [
  ['clinica', Stethoscope],
  ['cardio', HeartPulse],
  ['dentis', Smile],
  ['odonto', Smile],
  ['mastolog', Ribbon],
  ['estetic', Sparkles],
  ['obstetr', Baby],
  ['pediatr', Baby],
  ['exame', FlaskConical],
  ['fisio', Dumbbell],
  ['ginecolog', Venus],
  ['dermato', ScanFace],
  ['endocrin', Dna],
  ['urolog', Droplets],
];

function iconFor(title: string): LucideIcon {
  const key = normalize(title);
  return ICONS.find(([k]) => key.includes(k))?.[1] ?? Activity;
}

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
          {items.length ? (
            <div className="spec-grid">
              {items.map((x) => {
                const Icon = iconFor(x.title);
                return (
                  <article className="spec-card" key={x.id}>
                    {x.image_url ? (
                      <img src={x.image_url} alt={x.title} loading="lazy" className="spec-photo" />
                    ) : (
                      <span className="spec-icon" aria-hidden="true">
                        <Icon size={26} strokeWidth={1.6} />
                      </span>
                    )}
                    <h3>{x.title}</h3>
                    <p>{x.body}</p>
                    {x.detail && <p className="spec-detail">{x.detail}</p>}
                    <a className="spec-link" href={link} target="_blank" rel="noopener noreferrer">
                      {whatsapp ? 'Agendar atendimento' : 'Falar pelo Instagram'} <ArrowRight size={15} />
                    </a>
                  </article>
                );
              })}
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
