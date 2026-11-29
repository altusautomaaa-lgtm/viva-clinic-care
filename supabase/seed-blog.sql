-- Novos artigos do blog (7 posts). Rode no SQL Editor DEPOIS de setup.sql.
-- Idempotente: ON CONFLICT (slug) DO NOTHING (não sobrescreve edições feitas no painel).
-- Sem capa (cover_url NULL): o site exibe uma capa tipográfica por categoria.
-- Para trocar por foto, edite o post no /admin e preencha 'URL da imagem de capa'.

INSERT INTO public.posts (title, subtitle, slug, author, category, cover_url, body, seo_title, meta_description, status, published_at)
VALUES ('Pré-natal: por que começar cedo e o que acompanhar na gestação', 'As consultas de pré-natal protegem a saúde da gestante e do bebê. Entenda quando começar e o que costuma ser avaliado.', 'pre-natal-por-que-comecar-cedo', 'Equipe VivaMed', 'Saúde', NULL, '<p>Descobriu que está grávida? Uma das primeiras providências é agendar o pré-natal. O acompanhamento regular durante a gestação permite acompanhar o desenvolvimento do bebê, prevenir complicações e preparar a mulher para o parto e para os primeiros cuidados com o recém-nascido.</p>
<h2>Quando começar?</h2>
<p>O ideal é iniciar assim que a gravidez for confirmada, de preferência ainda no primeiro trimestre. O Ministério da Saúde recomenda no mínimo seis consultas durante toda a gestação, mas o número pode ser maior conforme a necessidade de cada gestante, de acordo com a avaliação do profissional.</p>
<h2>O que é avaliado nas consultas?</h2>
<ul>
<li>Peso, pressão arterial e crescimento do útero a cada consulta;</li>
<li>Exames de sangue e urina para identificar anemia, infecções, diabetes gestacional e outras condições;</li>
<li>Ultrassonografias para acompanhar o desenvolvimento e a posição do bebê;</li>
<li>Atualização das vacinas indicadas na gestação;</li>
<li>Espaço para tirar dúvidas e receber orientações sobre alimentação, atividade física e sinais de alerta.</li>
</ul>
<h2>Cuidados importantes</h2>
<p>Durante a gestação, não use medicamentos, chás ou suplementos sem orientação médica. O ácido fólico, por exemplo, costuma ser indicado para reduzir o risco de alterações no tubo neural do bebê, idealmente desde antes da gravidez, mas a dose e o momento devem ser definidos pelo profissional. Evite álcool e cigarro, mantenha uma alimentação variada e inclua atividade física leve se o médico liberar.</p>
<h2>Sinais que pedem atendimento imediato</h2>
<p>Procure atendimento sem esperar a próxima consulta se houver sangramento vaginal, perda de líquido, dor abdominal forte ou contrações regulares antes do tempo, dor de cabeça intensa, visão turva, inchaço súbito no rosto e nas mãos, febre ou redução importante dos movimentos do bebê.</p>
<h2>Saúde bucal na gestação</h2>
<p>As alterações hormonais aumentam o risco de gengivite durante a gravidez. O acompanhamento odontológico faz parte do cuidado pré-natal e pode ser feito com segurança, com os cuidados adequados e o conhecimento da equipe sobre a gestação.</p>', 'Pré-natal: quando começar e o que acompanhar | VivaMed', 'Saiba quando iniciar o pré-natal, quais exames e avaliações fazem parte do acompanhamento e quais sinais exigem atendimento imediato.', 'published', '2026-11-19 12:00:00+00')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.posts (title, subtitle, slug, author, category, cover_url, body, seo_title, meta_description, status, published_at)
VALUES ('Pressão alta: por que ela é silenciosa e como acompanhar', 'A hipertensão costuma não dar sintomas. Veja por que medir a pressão com regularidade faz diferença para o coração e para o resto do corpo.', 'pressao-alta-silenciosa-como-acompanhar', 'Equipe VivaMed', 'Saúde', NULL, '<p>A hipertensão arterial é uma das condições crônicas mais frequentes entre os adultos brasileiros e, justamente por isso, merece atenção. Ela é chamada de "silenciosa" porque, na maioria das vezes, não provoca sintomas nem dá qualquer aviso. Muita gente convive com a pressão elevada por anos sem saber.</p>
<h2>O que acontece quando a pressão fica alta?</h2>
<p>A pressão arterial é a força com que o sangue empurra as paredes das artérias a cada batimento. Quando esse valor permanece elevado por muito tempo, o coração trabalha com mais esforço e os vasos sanguíneos sofrem desgaste. Com o passar dos anos, isso aumenta o risco de infarto, AVC (derrame), insuficiência cardíaca e doença nos rins.</p>
<h2>Como saber se a minha pressão está alta?</h2>
<p>Só medindo. Dor de cabeça, tontura ou cansaço podem aparecer em alguns casos, mas não servem de parâmetro: muitas pessoas com pressão alta se sentem perfeitamente bem. Em consultório, valores a partir de 140/90 mmHg costumam ser considerados elevados, mas o diagnóstico depende de medidas repetidas e da avaliação do médico, que também considera idade, histórico e outros fatores de risco.</p>
<h2>Como medir corretamente em casa</h2>
<ul>
<li>Descanse por cerca de 5 minutos, sentado e com as costas apoiadas, antes de medir;</li>
<li>Evite café, cigarro e exercício físico nos 30 minutos anteriores;</li>
<li>Mantenha o braço apoiado na altura do coração e a bexiga vazia;</li>
<li>Use um aparelho validado e com braçadeira do tamanho adequado ao seu braço;</li>
<li>Anote os valores com data e horário para mostrar ao médico.</li>
</ul>
<h2>Hábitos que ajudam a controlar</h2>
<p>Mudanças no dia a dia fazem diferença tanto para prevenir quanto para controlar a hipertensão: reduzir o sal (a Organização Mundial da Saúde recomenda menos de 5 gramas por dia, o equivalente a uma colher de chá rasa), priorizar alimentos frescos, praticar atividade física com regularidade, manter um peso saudável, moderar o álcool e não fumar.</p>
<h2>Quando procurar um cardiologista ou clínico</h2>
<p>Adultos devem medir a pressão ao menos uma vez por ano, e com mais frequência se houver histórico familiar, diabetes, sobrepeso ou colesterol alto. Se o tratamento já foi indicado, nunca interrompa ou troque os medicamentos por conta própria: mesmo quando os números estão normais, é o tratamento que ajuda a mantê-los assim.</p>', 'Pressão alta: sintomas, como medir e como controlar | VivaMed', 'A hipertensão geralmente não causa sintomas. Entenda como medir a pressão corretamente, quais hábitos ajudam e quando procurar o médico.', 'published', '2026-11-12 12:00:00+00')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.posts (title, subtitle, slug, author, category, cover_url, body, seo_title, meta_description, status, published_at)
VALUES ('Diabetes: sinais de alerta e a importância do exame de glicemia', 'Entenda quais sintomas merecem atenção, quem deve investigar e quais exames ajudam no diagnóstico.', 'diabetes-sinais-de-alerta-e-exame-de-glicemia', 'Equipe VivaMed', 'Exames', NULL, '<p>O diabetes é uma condição em que o organismo tem dificuldade de controlar a quantidade de açúcar (glicose) no sangue. Quando não é diagnosticado e tratado, pode afetar olhos, rins, nervos e coração. A boa notícia é que, com diagnóstico precoce e acompanhamento, é possível viver bem e prevenir complicações.</p>
<h2>Sinais de alerta</h2>
<ul>
<li>Sede intensa e vontade de urinar com frequência;</li>
<li>Fome excessiva, mesmo comendo normalmente;</li>
<li>Perda de peso sem explicação;</li>
<li>Cansaço e fraqueza persistentes;</li>
<li>Visão embaçada;</li>
<li>Feridas que demoram a cicatrizar e infecções frequentes.</li>
</ul>
<p>Atenção: o diabetes tipo 2, o mais comum, pode se desenvolver de forma lenta e silenciosa, às vezes sem nenhum desses sinais. Por isso, o exame é a única forma segura de saber.</p>
<h2>Quem deve investigar?</h2>
<p>A investigação costuma ser indicada para quem tem sobrepeso ou obesidade, histórico de diabetes na família, pressão alta, colesterol ou triglicerídeos elevados, sedentarismo, diabetes durante a gravidez em gestações anteriores e idade mais avançada. O médico define o momento de começar e a frequência dos exames para cada pessoa.</p>
<h2>Quais exames ajudam no diagnóstico</h2>
<p>Os mais usados são a glicemia de jejum e a hemoglobina glicada (HbA1c), que mostra a média da glicose nos últimos meses. Em alguns casos, o médico pede também o teste oral de tolerância à glicose. Como referência, glicemia de jejum a partir de 126 mg/dL e hemoglobina glicada a partir de 6,5% são valores compatíveis com diabetes, sempre confirmados e interpretados pelo médico. Glicemia de jejum entre 100 e 125 mg/dL indica pré-diabetes, fase em que mudanças de hábito podem evitar a evolução da doença.</p>
<h2>Como se preparar para o exame</h2>
<p>A glicemia de jejum exige, em geral, pelo menos 8 horas sem comer, podendo beber água. A hemoglobina glicada, na maioria dos casos, não exige jejum. Siga sempre a orientação do laboratório e do seu médico.</p>
<h2>Prevenção e cuidado no dia a dia</h2>
<p>Alimentação equilibrada, com menos ultraprocessados e bebidas açucaradas, atividade física regular e controle do peso reduzem de forma importante o risco do diabetes tipo 2. Quem já tem o diagnóstico deve manter o acompanhamento com o endocrinologista ou com o clínico e seguir o tratamento indicado.</p>', 'Diabetes: sintomas e exames de glicemia | VivaMed', 'Conheça os sinais de alerta do diabetes, quem deve investigar e como funcionam a glicemia de jejum e a hemoglobina glicada.', 'published', '2026-11-05 12:00:00+00')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.posts (title, subtitle, slug, author, category, cover_url, body, seo_title, meta_description, status, published_at)
VALUES ('Proteção solar: como cuidar da pele no verão brasileiro', 'Protetor, horários e hábitos simples que reduzem o risco de queimaduras, manchas e câncer de pele.', 'protecao-solar-cuidados-com-a-pele-no-verao', 'Equipe VivaMed', 'Dicas de saúde', NULL, '<p>Com o verão chegando e o sol cada vez mais forte, vale lembrar: a proteção solar é um cuidado para o ano todo, e não apenas para a praia. A exposição acumulada à radiação ultravioleta é a principal causa do envelhecimento precoce da pele e do câncer de pele, o tipo de câncer mais frequente no Brasil.</p>
<h2>Como escolher o protetor solar</h2>
<p>A Sociedade Brasileira de Dermatologia recomenda protetor com fator de proteção solar (FPS) 30 ou mais, de amplo espectro, ou seja, que protege contra raios UVA e UVB. Escolha uma versão adequada ao seu tipo de pele (oleosa, seca ou sensível): o melhor protetor é aquele que você gosta de usar todos os dias.</p>
<h2>Como aplicar do jeito certo</h2>
<ul>
<li>Aplique de 15 a 30 minutos antes de sair de casa;</li>
<li>Use quantidade generosa, sem esquecer orelhas, pescoço, colo, mãos e pés;</li>
<li>Reaplique a cada duas horas e sempre após suar muito ou entrar na água;</li>
<li>Use também em dias nublados, porque a radiação ultravioleta atravessa as nuvens.</li>
</ul>
<h2>Outros cuidados que fazem diferença</h2>
<p>Evite a exposição direta entre 10h e 16h, quando a radiação é mais intensa. Use chapéu de aba larga, óculos com proteção UV e roupas leves, de preferência com proteção UV. Procure a sombra sempre que possível e mantenha-se hidratado.</p>
<h2>Fique atento às pintas e manchas</h2>
<p>Observe sua pele com regularidade. Procure um dermatologista se notar uma pinta ou mancha que mude de cor, forma ou tamanho, que tenha bordas irregulares ou várias cores, ou uma ferida que não cicatriza. Esses sinais não significam necessariamente câncer, mas precisam ser avaliados por um especialista. A avaliação dermatológica periódica é especialmente importante para quem tem pele clara, muitas pintas, histórico familiar de câncer de pele ou muita exposição ao sol.</p>
<h2>Bebês e crianças</h2>
<p>Em crianças pequenas, a proteção deve ser feita principalmente com sombra e roupas adequadas. Em bebês menores de seis meses, o uso de protetor solar só deve ser feito com orientação do pediatra.</p>', 'Proteção solar: como escolher e usar o protetor | VivaMed', 'Veja como escolher o protetor solar, aplicar corretamente e identificar pintas e manchas que precisam de avaliação do dermatologista.', 'published', '2026-10-29 12:00:00+00')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.posts (title, subtitle, slug, author, category, cover_url, body, seo_title, meta_description, status, published_at)
VALUES ('Saúde das mamas: mamografia, autoconhecimento e quando procurar o médico', 'O que toda mulher precisa saber sobre rastreamento, sinais de alerta e acompanhamento ao longo da vida.', 'saude-das-mamas-mamografia-e-autoconhecimento', 'Equipe VivaMed', 'Prevenção', NULL, '<p>O câncer de mama é um dos cânceres mais frequentes entre as mulheres brasileiras, e o diagnóstico precoce é um dos fatores que mais aumentam as chances de um tratamento bem-sucedido. Cuidar das mamas não é uma questão de um mês no ano: é um acompanhamento que dura a vida toda.</p>
<h2>Mamografia: quando começar?</h2>
<p>A mamografia é o principal exame de rastreamento e pode identificar alterações antes mesmo de serem percebidas ao toque. As recomendações variam conforme a instituição: o Ministério da Saúde indica o exame a cada dois anos para mulheres entre 50 e 69 anos, enquanto sociedades médicas, como a Sociedade Brasileira de Mastologia, recomendam começar aos 40 anos, com exame anual. Por isso, a melhor hora de começar depende do seu histórico, e o ideal é conversar com um mastologista ou ginecologista.</p>
<h2>E o autoexame?</h2>
<p>Hoje, a orientação é valorizar o autoconhecimento das mamas: observar e conhecer o próprio corpo no dia a dia, em vez de seguir uma técnica rígida. Isso não substitui a mamografia nem a consulta médica, mas ajuda a perceber mudanças que merecem avaliação.</p>
<h2>Sinais que merecem atenção</h2>
<ul>
<li>Nódulo ou caroço na mama ou na axila;</li>
<li>Alteração na pele da mama, como vermelhidão, retração ou aspecto de casca de laranja;</li>
<li>Mudança no formato ou no tamanho de uma das mamas;</li>
<li>Saída espontânea de secreção pelo mamilo;</li>
<li>Retração do mamilo ou ferida que não cicatriza.</li>
</ul>
<p>Nem toda alteração significa câncer, e a maioria dos nódulos é benigna, mas apenas o exame clínico e os exames de imagem podem confirmar. Se notar algo diferente, não espere a próxima consulta de rotina.</p>
<h2>Fatores que aumentam o risco</h2>
<p>Histórico familiar de câncer de mama ou de ovário, idade mais avançada, obesidade, consumo de álcool, sedentarismo e algumas condições genéticas estão associados a maior risco. Mulheres com esse perfil podem precisar de um acompanhamento diferenciado, definido pelo especialista.</p>
<h2>Hábitos que ajudam</h2>
<p>Manter o peso saudável, praticar atividade física, reduzir o álcool, evitar o tabagismo e, quando possível, amamentar são hábitos associados à redução do risco. E, acima de tudo, manter consultas e exames em dia.</p>', 'Saúde das mamas: mamografia e sinais de alerta | VivaMed', 'Entenda quando fazer mamografia, por que o autoconhecimento das mamas importa e quais sinais exigem avaliação médica.', 'published', '2026-10-22 12:00:00+00')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.posts (title, subtitle, slug, author, category, cover_url, body, seo_title, meta_description, status, published_at)
VALUES ('Sono e saúde: como melhorar a qualidade do seu descanso', 'Dormir bem é tão importante quanto se alimentar e se exercitar. Veja hábitos que ajudam e sinais de que vale procurar ajuda.', 'sono-e-saude-como-melhorar-o-descanso', 'Equipe VivaMed', 'Bem-estar', NULL, '<p>Dormir não é perda de tempo: é durante o sono que o corpo se recupera, a memória se consolida e hormônios importantes são regulados. A maioria dos adultos precisa de 7 a 9 horas de sono por noite, mas a qualidade conta tanto quanto a quantidade.</p>
<h2>O que o sono ruim pode causar?</h2>
<p>Dormir mal com frequência está associado a cansaço, dificuldade de concentração, irritabilidade e aumento do apetite, além de maior risco de problemas como pressão alta, diabetes e ganho de peso. Também pode afetar a imunidade e o humor.</p>
<h2>Hábitos que ajudam a dormir melhor</h2>
<ul>
<li>Mantenha horários regulares para deitar e acordar, inclusive nos fins de semana;</li>
<li>Deixe o quarto escuro, silencioso e com temperatura agradável;</li>
<li>Evite telas (celular, TV, computador) na hora anterior a dormir;</li>
<li>Reduza a cafeína no fim da tarde e evite refeições pesadas e álcool à noite;</li>
<li>Pratique atividade física regularmente, de preferência longe da hora de dormir;</li>
<li>Reserve a cama para dormir, evitando trabalhar ou resolver pendências nela.</li>
</ul>
<h2>Uma rotina que prepara o corpo</h2>
<p>Criar um ritual relaxante antes de dormir, como leitura leve, banho morno ou exercícios de respiração, ajuda o corpo a entender que é hora de desacelerar. Se precisar cochilar durante o dia, prefira sestas curtas, de 20 a 30 minutos, no início da tarde.</p>
<h2>Quando procurar um médico</h2>
<p>Vale buscar avaliação se você tem dificuldade para dormir ou acorda várias vezes por noite durante semanas, ronca alto, tem pausas na respiração percebidas por quem dorme ao lado, sente sonolência excessiva durante o dia ou acorda cansado mesmo após uma noite inteira de sono. Esses sinais podem indicar condições como insônia crônica ou apneia do sono, que têm tratamento.</p>
<p>Evite usar medicamentos para dormir sem orientação médica: além de nem sempre resolverem a causa, podem trazer efeitos indesejados e dependência.</p>', 'Como dormir melhor: hábitos e quando procurar ajuda | VivaMed', 'Dormir mal afeta o humor, a concentração e a saúde do coração. Veja hábitos simples para melhorar o sono e quando buscar avaliação médica.', 'published', '2026-10-17 12:00:00+00')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.posts (title, subtitle, slug, author, category, cover_url, body, seo_title, meta_description, status, published_at)
VALUES ('Quando levar a criança ao dentista pela primeira vez', 'A recomendação é antes do que muitos pais imaginam. Veja por que começar cedo e como tornar as visitas tranquilas.', 'primeira-consulta-da-crianca-no-dentista', 'Equipe VivaMed', 'Odontologia', NULL, '<p>Muitos pais só levam a criança ao dentista quando surge uma dor ou uma cárie. Mas a recomendação da odontopediatria é outra: a primeira consulta deve acontecer assim que os primeiros dentes nascem, por volta dos seis meses, e, no máximo, até o primeiro ano de vida.</p>
<h2>Por que começar tão cedo?</h2>
<p>Nessa fase, o objetivo não é tratar, e sim orientar. O dentista conversa com a família sobre higiene, alimentação e hábitos, avalia o desenvolvimento da boca e identifica cedo qualquer alteração. Dentes de leite saudáveis também guiam o crescimento dos dentes permanentes e ajudam na mastigação e na fala.</p>
<h2>O que acontece na primeira consulta?</h2>
<ul>
<li>Conversa com os pais sobre rotina de higiene, mamadeira, chupeta e alimentação;</li>
<li>Avaliação suave da boca, da gengiva e dos dentes que já nasceram;</li>
<li>Orientações sobre como limpar a boca do bebê e quando introduzir a escova;</li>
<li>Definição da frequência de retorno, que o dentista indica conforme cada caso.</li>
</ul>
<h2>Cuidados em casa</h2>
<p>Antes de os dentes nascerem, a gengiva pode ser limpa com gaze ou fralda de tecido limpa, umedecida em água filtrada. Com os primeiros dentes, a escovação deve começar, com escova infantil macia e a quantidade de creme dental que o dentista indicar para a idade. Enquanto a criança não tiver coordenação suficiente, o adulto deve fazer ou supervisionar a escovação.</p>
<p>Evite deixar a criança dormir com mamadeira de leite ou de líquidos adoçados e retarde ao máximo a introdução do açúcar na alimentação: a cárie na infância está muito ligada à frequência de consumo de açúcar.</p>
<h2>Como deixar as visitas tranquilas</h2>
<p>Fale do dentista de forma positiva, não use a consulta como ameaça ou castigo e escolha horários em que a criança esteja descansada. Visitas regulares, mesmo sem dor, ajudam a criar confiança e a transformar o dentista em um aliado da saúde, e não em motivo de medo.</p>', 'Primeira consulta da criança no dentista: quando ir | VivaMed', 'A odontopediatria recomenda a primeira visita quando os primeiros dentes nascem. Saiba o que esperar da consulta e como cuidar em casa.', 'published', '2026-10-14 12:00:00+00')
ON CONFLICT (slug) DO NOTHING;
