
import { createFileRoute } from '@tanstack/react-router';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  ContactStrip,
  EmptyContent,
  useSite,
  useWhatsApp,
} from '@/components/site';
import {
  commonDetail,
  SpecialtyIcon,
  specialtyAnchor,
} from '@/components/specialties';
import { instagram, metadata } from '@/lib/site';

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
  ['2', 'Fale com nossa equipe', 'Consulte horários e disponibilidade pelo WhatsApp.'],
  ['3', 'Seja atendido perto de casa', 'Atendimento em Comendador Soares, Nova Iguaçu.'],
] as const;

function Specialties() {
  const {
    data,
    isLoading,
    isError,
    error,
    status,
    fetchStatus,
  } = useSite();

  const whatsapp = useWhatsApp();

  // Carregamento dos dados
  if (isLoading) {
    return (
      <main className="min-h-screen bg-white px-6 py-20 text-center">
        <p className="text-sm text-slate-600">
          Carregando especialidades...
        </p>
      </main>
    );
  }

  // Erro na consulta
  if (isError) {
    return (
      <main className="min-h-screen bg-white px-6 py-20 text-center">
        <h1 className="mb-4 text-2xl font-bold text-[#073D2D]">
          Erro ao carregar especialidades
        </h1>

        <p className="text-sm text-red-600">
          {error instanceof Error
            ? error.message
            : 'Ocorreu um erro ao consultar os dados.'}
        </p>

        <p className="mt-3 text-xs text-slate-400">
          Status: {status} | Busca: {fetchStatus}
        </p>
      </main>
    );
  }

  // Verifica se existem dados
  if (!data) {
    return (
      <main className="min-h-screen bg-white px-6 py-20 text-center">
        <EmptyContent text="Nenhum dado foi retornado. Entre em contato com nossa equipe." />
      </main>
    );
  }

  // Filtra as especialidades
  const items = data.content.filter(
    (item) => item.section === 'specialties',
  );

  const link = whatsapp ?? instagram;
  const shared = commonDetail(items);

  return (
    <main className="bg-white">

      {/* Cabeçalho */}
      <section className="mx-auto max-w-[1280px] px-6 pb-8 pt-14 md:px-8 md:pt-16">
        <span className="mb-3 block text-[11px] font-extrabold uppercase tracking-[2px] text-emerald-700">
          Cuidado e atenção com você
        </span>

        <h1 className="mb-4 text-3xl font-bold tracking-tight text-[#073D2D] sm:text-4xl md:text-[44px]">
          Nossas especialidades
        </h1>

        <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          Do clínico geral aos cuidados específicos de cada fase da vida,
          tudo em um só lugar.
        </p>
      </section>

      {/* Contato */}
      <section className="mx-auto mb-10 max-w-[1280px] px-6 md:px-8">
        <div className="flex flex-col gap-4 rounded-md border-l-4 border-emerald-700 bg-[#E9F4ED] p-5 sm:flex-row sm:items-center">
          <MessageCircle
            size={21}
            className="shrink-0 text-emerald-700"
            aria-hidden="true"
          />

          <p className="flex-1 text-sm leading-6 text-[#174B38]">
            {shared ||
              'Consulte a disponibilidade de horários com nossa equipe.'}
          </p>

          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800 transition-colors hover:text-emerald-600"
          >
            {whatsapp
              ? 'Falar pelo WhatsApp'
              : 'Falar pelo Instagram'}

            <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Especialidades */}
      <section className="pb-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">

          {items.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

              {items.map((item) => (
                <article
                  key={item.id}
                  id={specialtyAnchor(item.title)}
                  className="group flex min-h-[260px] flex-col rounded-lg border border-[#DCE5DF] bg-white p-7 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-[0_15px_35px_rgba(13,83,54,0.09)] focus-within:border-emerald-400"
                >

                  {/* Ícone */}
                  <div className="mb-5 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#E8F4EC] text-emerald-800 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D7ECDF]">
                    <SpecialtyIcon title={item.title} />
                  </div>

                  {/* Título */}
                  <h2 className="mb-2 text-xl font-bold text-[#073D2D]">
                    {item.title}
                  </h2>

                  {/* Descrição */}
                  <p className="text-sm leading-7 text-slate-600">
                    {item.body}
                  </p>

                  {/* Detalhes */}
                  {item.detail && item.detail !== shared && (
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {item.detail}
                    </p>
                  )}

                  {/* Agendamento */}
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-emerald-800 transition-colors hover:text-emerald-600"
                  >
                    {whatsapp
                      ? 'Agendar atendimento'
                      : 'Falar pelo Instagram'}

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>

                </article>
              ))}

            </div>
          ) : (
            <EmptyContent text="Estamos atualizando a lista de especialidades. Entre em contato para confirmar os atendimentos disponíveis." />
          )}

        </div>
      </section>

      {/* Etapas do atendimento */}
      <section className="bg-[#F2F7F3] py-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">

          <div className="mb-10 max-w-xl">
            <span className="mb-3 block text-[11px] font-extrabold uppercase tracking-[2px] text-emerald-700">
              Simples e prático
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-[#073D2D] sm:text-4xl">
              Agendar é simples
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Estamos aqui para ajudar você em cada etapa do atendimento.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">

            {STEPS.map(([number, title, description]) => (
              <li
                key={number}
                className="rounded-lg border border-[#DCE5DF] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-800 text-lg font-bold text-white">
                  {number}
                </span>

                <h3 className="mb-2 text-lg font-bold text-[#073D2D]">
                  {title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </li>
            ))}

          </ol>
        </div>
      </section>

      {/* Contato final */}
      <ContactStrip />

    </main>
  );
}
