import { Specialty, MethodPhase, Testimonial, FAQItem, BotanicalRitual, StatMetric } from '../types';
import photoClinicalImg from '../assets/luana-jaleco.jpg';
import photoConsultorioImg from '../assets/luana-consultorio.jpg';

export const BRAND_INFO = {
  name: 'Luana Lopes',
  professional: 'Luana Lopes',
  role: 'Massoterapeuta Integrativa & Especialista em Fitoterapia',
  specialization: 'Criadora dos métodos Alquimia das Raízes e Despertar das Raízes',
  academic: 'Graduanda em Naturologia',
  credentials: [
    { council: 'FENATE/RJ', code: '0080' },
    { council: 'ABRANA', code: '100647' },
    { council: 'CRTH-BR', code: '02840/25' },
  ],
  awards: '4º Lugar no Campeonato Internacional de Massoterapia (2026)',
  location: 'Rio de Janeiro – RJ (Espaço Zensorial)',
  locationCity: 'Rio de Janeiro, RJ',
  phoneDisplay: '(21) 98447-0911',
  phoneRaw: '5521984470911',
  email: 'terapiasmulticarerj@gmail.com',
  instagram: '@luanalopes.raizes',
  instagramUrl: 'https://instagram.com/luanalopes.raizes',
  googleReviewsUrl: 'https://share.google/SmwGomVV8zne8oDlE',
  photoClinical: photoClinicalImg,
  photoConsultorio: photoConsultorioImg,
  tagline: 'Despertando as raízes da saúde através da alquimia entre a sabedoria da natureza e o cuidado sistêmico.',
};

export const STATS: StatMetric[] = [
  {
    value: '4º Lugar',
    label: 'Campeonato Mundial',
    description: '4º lugar no Campeonato Internacional de Massoterapia (2026)',
  },
  {
    value: '+10 Anos',
    label: 'Dedicação Terapêutica',
    description: 'Início oficial aos 17 anos com paixão pelo toque restaurador',
  },
  {
    value: '3 Registros',
    label: 'Chancelas Oficiais',
    description: 'Registrada na FENATE/RJ, ABRANA e CRTH-BR',
  },
  {
    value: '100%',
    label: 'Personalização Botânica',
    description: 'Óleos vegetais puros e sinergias fitoterápicas sob medida',
  },
];

export const SPECIALTIES: Specialty[] = [
  {
    id: 'massoterapia-avancada',
    title: 'Massoterapia Integrativa: Alquimia das Raízes',
    subtitle: 'Precisão anatômica & liberação fascial profunda',
    tagline: 'Devolve a leveza, destrava bloqueios e pacifica o sistema nervoso.',
    badge: 'Alívio Tensional Profundo',
    description:
      'Uno manobras de liberação miofascial profunda, descompressão articular suave e sinergias fitoterápicas nobres para devolver a liberdade de movimento.',
    forWhom:
      'Indicada para quem sofre com o estresse diário, dores tensionais crônicas (pescoço, trapézios, lombar), cefaleia tensional, esgotamento físico ou mental e busca práticas que potencializam o sistema de defesa do organismo.',
    experience:
      'Inicia com acolhimento sensorial e aplicação de óleos vegetais aquecidos com ativos botânicos específicos para soltar pontos-gatilho e regular o tônus muscular.',
    benefits: [
      'Alívio imediato e sustentado de dores nas costas e cervical',
      'Desativação de pontos-gatilho e liberação miofascial',
      'Regulação do sistema nervoso simpático (redução do cortisol)',
      'Aumento da oxigenação tecidual e amplitude articular',
    ],
    duration: 'Sessões de 60 a 90 min',
    iconName: 'Sparkles',
    popular: true,
  },
  {
    id: 'detox-vitalidade',
    title: 'Protocolos de Desintoxicação & Vitalidade',
    subtitle: 'Detox Iônico & Práticas Naturais Regenerativas',
    tagline: 'Reset metabólico e purificação das sobrecargas do organismo.',
    badge: 'Regeneração Metabólica',
    description:
      'Abordagem sistêmica que combina a tecnologia de desintoxicação iônica celular com o poder drenante da fitoterapia botânica para promover a eliminação de toxinas.',
    forWhom:
      'Pessoas com sensação de peso corporal, retenção hídrica, fadiga crônica, lentidão digestiva ou que buscam práticas que potencializam o sistema de defesa do organismo.',
    experience:
      'Associação de banho iônico podal, estimulação de pontos reflexos e orientações botânicas que potencializam os emunctórios naturais do organismo.',
    benefits: [
      'Descongestão linfática e estímulo à drenagem celular',
      'Sensação de leveza nos membros inferiores',
      'Revitalização da disposição diária e clareza mental',
      'Equilíbrio eletrolítico e suporte à homeostase natural',
    ],
    duration: 'Sessões de 60 min',
    iconName: 'Droplets',
  },
];

export const METHOD_PHASES: MethodPhase[] = [
  {
    step: 1,
    title: 'A Escuta Inicial',
    description:
      'Acolhimento humanizado onde você é acolhido como interagente consciente da própria história. Mapeio queixas e o organismo de forma integral.',
    details: [
      'Análise biomecânica e palpatória sutil',
      'Compreensão do histórico de dores e estresse',
      'Definição personalizada do objetivo da sessão',
    ],
    iconName: 'HeartHandshake',
  },
  {
    step: 2,
    title: 'O Ritual Sensorial',
    subtitle: 'Estação Botânica & Acolhimento Neurovegetativo',
    description:
      'Antes de qualquer toque na maca, desacelero o sistema nervoso central. Nossa estação de chás botânicos e infusões ativas prepara o organismo para receber o tratamento.',
    details: [
      'Degustação de infusões botânicas terapêuticas',
      'Aromas vivos com ramos frescos de eucalipto',
      'Harmonização da iluminação e ambiência acolhedora',
    ],
    iconName: 'Coffee',
  },
  {
    step: 3,
    title: 'A Prática Integrada',
    subtitle: 'Precisão Anatômica & Alquimia Manual',
    description:
      'Aplicação de técnicas manuais de alta precisão combinadas a sinergias fitoterápicas e óleos vegetais nobres. O toque consciente atua nas camadas profundas para desatar nós e restabelecer o fluxo vital.',
    details: [],
    iconName: 'Leaf',
  },
];

export const BOTANICAL_RITUALS: BotanicalRitual[] = [
  {
    id: 'eucalipto-fresco',
    title: 'Ramos de Eucalipto Fresco',
    botanicalElement: 'Folhas frescas selecionadas',
    purpose: 'Limpeza do campo mental e abertura das vias respiratórias profundas.',
    sensoryNote: 'Notas balsâmicas e refrescantes que induzem à presença no presente.',
  },
  {
    id: 'cha-botanico',
    title: 'Estação de Boas-Vindas Botânica',
    botanicalElement: 'Infusões fitoterápicas e sementes medicinais',
    purpose: 'Preparo metabólico e sedação suave do sistema nervoso autônomo.',
    sensoryNote: 'Aroma delicado com calor acolhedor que relaxa a musculatura e acalma os sentidos.',
  },
  {
    id: 'oleos-sinergicos',
    title: 'Óleos Vegetais Puros & Fitossinergia',
    botanicalElement: 'Bases vegetais nobres e extratos concentrados',
    purpose: 'Nutrição celular, deslizamento térmico e permeação ativa dos tecidos.',
    sensoryNote: 'Toque aveludado e fragrância herbal terrosa que ancora a mente no corpo.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Amanda Fernandes',
    role: 'Cliente Verificada no Google',
    location: 'Rio de Janeiro – RJ',
    treatment: 'Massoterapia Integrativa: Alquimia das Raízes',
    quote:
      'A Luana é uma profissional fora de série! O atendimento no Espaço Zensorial é impecável desde o primeiro minuto. A massoterapia com a alquimia das raízes aliviou dores intensas na cervical que me incomodavam há meses. Saí renovada, leve e sem dor alguma. Super recomendo!',
    highlight: 'Alívio imediato da cervical e sensação de paz absoluta',
    stars: 5,
    source: 'Google Avaliações',
    date: 'há 2 semanas',
  },
  {
    id: 't2',
    author: 'Rodrigo Mendes',
    role: 'Cliente Verificado no Google',
    location: 'Rio de Janeiro – RJ',
    treatment: 'Massoterapia Integrativa: Alquimia das Raízes',
    quote:
      'Experiência fantástica com a Luana Lopes. A sensibilidade e precisão técnica dela são raríssimas. Minha coluna lombar estava muito travada devido ao trabalho e o atendimento me devolveu qualidade de vida e total mobilidade. Nota 10!',
    highlight: 'Recuperação total da coluna lombar e qualidade de vida',
    stars: 5,
    source: 'Google Avaliações',
    date: 'há 1 mês',
  },
  {
    id: 't3',
    author: 'Juliana Silveira',
    role: 'Cliente Verificada no Google',
    location: 'Rio de Janeiro – RJ',
    treatment: 'Protocolos de Desintoxicação & Vitalidade',
    quote:
      'Atendimento impecável com uma energia incrível de acolhimento. O protocolo detox e a fitoterapia proporcionaram uma sensação de leveza nos membros inferiores sem igual. Espaço aconchegante, seguro e profissional.',
    highlight: 'Sensação de leveza nos membros inferiores e bem-estar',
    stars: 5,
    source: 'Google Avaliações',
    date: 'há 2 meses',
  },
  {
    id: 't4',
    author: 'Marcelo Costa',
    role: 'Cliente Verificado no Google',
    location: 'Rio de Janeiro – RJ',
    treatment: 'Massoterapia Integrativa: Alquimia das Raízes',
    quote:
      'A Luana entende o corpo humano com uma maestria impressionante. Ambiente extremamente agradável, pontualidade britânica e um alívio tensional que durou a semana inteira. O melhor cuidado integrativo do Rio de Janeiro!',
    highlight: 'Alívio tensional prolongado e técnica primorosa',
    stars: 5,
    source: 'Google Avaliações',
    date: 'há 3 meses',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'conceito',
    question: 'Por que o termo "interagente" é utilizado em vez de "paciente" ou "cliente"?',
    answer:
      'O termo interagente reflete a autonomia da nossa prática: você não é um espectador passivo do seu tratamento, mas um participante ativo, consciente e com plena qualidade de vida na sua própria jornada de saúde e reconexão corporal.',
  },
  {
    id: 'faq-2',
    category: 'atendimento',
    question: 'O que devo esperar do meu primeiro atendimento?',
    answer:
      'Seu atendimento começa com uma conversa acolhedora (escuta inicial), seguida pela nossa estação de chás botânicos e fitoterápicos para desacelerar o ritmo. Em seguida, desenvolvemos a prática corporal e terapêutica sob medida para o seu momento específico.',
  },
  {
    id: 'faq-3',
    category: 'metodo',
    question: 'As terapias substituem o acompanhamento médico tradicional?',
    answer:
      'Não. A massoterapia integrativa e as práticas naturais atuam como terapias complementares e integrativas, promovendo o bem-estar sistêmico e o alívio das dores em perfeita harmonia com o cuidado médico convencional.',
  },
  {
    id: 'faq-4',
    category: 'metodo',
    question: 'Como funcionam os rituais fitoterápicos e sensoriais?',
    answer:
      'Utilizamos óleos vegetais puros, sinergias aromáticas e chás para preparar o corpo e os sentidos. A pele e o olfato atuam diretamente sobre o sistema nervoso central, facilitando o relaxamento profundo e potencializando o toque terapêutico.',
  },
  {
    id: 'faq-5',
    category: 'atendimento',
    question: 'Como são realizados os agendamentos e onde acontecem os atendimentos?',
    answer:
      'Os atendimentos são presenciais, exclusivamente com hora marcada, em um ambiente preparado no Rio de Janeiro – RJ (Espaço Zensorial). Agendamentos e dúvidas são feitos diretamente pelo WhatsApp comercial (21) 98447-0911.',
  },
];

export const SYMPTOM_FINDER = [
  {
    id: 'costas-lombar',
    title: 'Dores na Coluna & Lombar',
    icon: 'Activity',
    recommendedService: 'massoterapia-avancada',
    desc: 'Tensão contínua, queimação lombar ou rigidez matinal.',
  },
  {
    id: 'cervical-estresse',
    title: 'Pescoço & Ombros Travados',
    icon: 'ShieldAlert',
    recommendedService: 'massoterapia-avancada',
    desc: 'Sobrecarga de estresse, tensão acumulada e cefaleia.',
  },
  {
    id: 'fadiga-retencao',
    title: 'Retenção & Cansaço',
    icon: 'Droplets',
    recommendedService: 'detox-vitalidade',
    desc: 'Pernas cansadas, retenção de líquidos e falta de disposição.',
  },
  {
    id: 'esgotamento-integral',
    title: 'Esgotamento Físico & Mental',
    icon: 'Sparkles',
    recommendedService: 'massoterapia-avancada',
    desc: 'Sensação de desalinhamento geral e necessidade de renovação total.',
  },
];
