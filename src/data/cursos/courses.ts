import { Course } from '../../types/academy';
import {
  EXISTING_LESSON_THEMES,
  EXISTING_MODULE_THEMES,
  EXPANDED_MODULES_BY_COURSE,
  THEME_META,
} from './expandedModules';

const BASE_COURSES: Course[] = [
  {
    id: 'financas-pessoais-patrimonio',
    slug: 'financas-pessoais-patrimonio',
    title: 'Finanças Pessoais e Construção de Patrimônio',
    shortTitle: 'Finanças Pessoais',
    subtitle:
      'Organização do orçamento doméstico, quitação de dívidas e estruturação de hábitos para acumulação patrimonial de longo prazo.',
    rating: '4,9',
    coverImage: '/assets/images/impressionist-financas-pessoais.jpg',
    artStyleNote: 'Pintura impressionista a óleo sobre tela: mesa de estufa coberta por linho branco com balança de latão, livro-razão e peônias rosa em meio a folhagens verde-escuras.',
    level: 'Fundamentos',
    professorIds: ['nathalia-arcuri', 'gustavo-cerbasi'],
    guestIds: ['thiago-nigro', 'bruno-perini', 'leanderson-reis'],
    modules: [
      {
        id: 'fp-m1',
        number: 1,
        title: 'Módulo 1: Diagnóstico, Orçamento e Saída das Dívidas',
        subtitle:
          'Procedimentos iniciais para auditar receitas e despesas e converter renda em excedente mensal.',
        lessons: [
          {
            id: 'fp-1-1',
            code: '1.1',
            title: 'Como Fazer o Dinheiro Sobrar Todo Mês (Faxina Financeira)',
            youtubeId: '5XBtnZZOjmQ',
            youtubeUrl: 'https://www.youtube.com/watch?v=5XBtnZZOjmQ',
            channelName: 'Me Poupe!',
            durationMinutes: 18,
            durationLabel: '18 min',
            language: 'PT-BR',
            speakerIds: ['nathalia-arcuri'],
            guestIds: [],
            speakerDisplay: 'Nathalia Arcuri',
            isGuestSession: false,
            description:
              'Método em três etapas para auditoria de despesas recorrentes, redefinição de prioridades e liberação de margem mensal para aportes.',
            keyTakeaways: [
              'Separação entre gastos essenciais, escolhas de estilo de vida e metas de liberdade.',
              'Corte de desperdícios invisíveis no orçamento mensal.',
              'Automatização das aplicações logo no início do mês.',
            ],
          },
          {
            id: 'fp-1-2',
            code: '1.2',
            title: 'Estratégia Objetiva para Sair das Dívidas e Limpar o Nome',
            youtubeId: 'Lt_4QDjNDxc',
            youtubeUrl: 'https://www.youtube.com/watch?v=Lt_4QDjNDxc',
            channelName: 'Me Poupe!',
            durationMinutes: 22,
            durationLabel: '22 min',
            language: 'PT-BR',
            speakerIds: ['nathalia-arcuri'],
            guestIds: [],
            speakerDisplay: 'Nathalia Arcuri',
            isGuestSession: false,
            description:
              'Mapeamento de juros reais, renegociação de passivos onerosos e ordenação da quitação de dívidas para prevenção de inadimplência.',
            keyTakeaways: [
              'Ordenamento das dívidas pelo Custo Efetivo Total (CET).',
              'Substituição de rotativo caro por linhas de crédito mais baratas.',
              'Formação de reserva mínima antes de acelerar quitações.',
            ],
          },
          {
            id: 'fp-1-3',
            code: '1.3',
            title: 'Finanças na Prática: O Que Realmente Constrói Riqueza',
            youtubeId: 'bRAHq8Sbvzk',
            youtubeUrl: 'https://www.youtube.com/watch?v=bRAHq8Sbvzk',
            channelName: 'Gustavo Cerbasi',
            durationMinutes: 46,
            durationLabel: '46 min',
            language: 'PT-BR',
            speakerIds: ['gustavo-cerbasi'],
            guestIds: [],
            speakerDisplay: 'Gustavo Cerbasi',
            isGuestSession: false,
            description:
              'Análise de decisões de consumo, alinhamento financeiro familiar e escolha entre compra e locação de imóvel, considerando seus efeitos sobre a eficiência patrimonial.',
            keyTakeaways: [
              'Diferença entre renda elevada e acumulação genuína de patrimônio.',
              'Impacto dos custos fixos familiares na liberdade de longo prazo.',
              'Planejamento conjunto para casais e famílias.',
            ],
          },
        ],
      },
      {
        id: 'fp-m2',
        number: 2,
        title: 'Módulo 2: Disciplina de Aportes e Primeiros Investimentos',
        subtitle:
          'Estruturação de rotina mensal de alocação e aplicação prática do efeito dos juros compostos.',
        lessons: [
          {
            id: 'fp-2-1',
            code: '2.1',
            title: 'O Que Fazer Sempre Que Você Receber Seu Salário',
            youtubeId: 'C67qPfI8_hg',
            youtubeUrl: 'https://www.youtube.com/watch?v=C67qPfI8_hg',
            channelName: 'Gustavo Cerbasi',
            durationMinutes: 19,
            durationLabel: '19 min',
            language: 'PT-BR',
            speakerIds: ['gustavo-cerbasi'],
            guestIds: [],
            speakerDisplay: 'Gustavo Cerbasi',
            isGuestSession: false,
            description:
              'Exposição de modelo de alocação da renda entre custos fixos, consumo presente e ativos geradores de caixa, com foco na preservação da taxa de poupança.',
            keyTakeaways: [
              'Regra de pagar-se primeiro antes de consumir.',
              'Definição de taxa mínima de poupança rumo à independência.',
              'Prevenção da inflação silenciosa do padrão de vida.',
            ],
          },
          {
            id: 'fp-2-2',
            code: '2.2',
            title: 'Guia Essencial para Começar a Investir com Pouco Dinheiro',
            youtubeId: 'JtDrb2BPBf4',
            youtubeUrl: 'https://www.youtube.com/watch?v=JtDrb2BPBf4',
            channelName: 'Me Poupe!',
            durationMinutes: 25,
            durationLabel: '25 min',
            language: 'PT-BR',
            speakerIds: ['nathalia-arcuri'],
            guestIds: [],
            speakerDisplay: 'Nathalia Arcuri',
            isGuestSession: false,
            description:
              'Orientações técnicas para migração da poupança e seleção de títulos líquidos adequados à reserva de emergência.',
            keyTakeaways: [
              'Critério de liquidez diária para a reserva de emergência.',
              'Comparação entre poupança, CDBs e Tesouro Selic.',
              'Importância da constância nos primeiros aportes.',
            ],
          },
        ],
      },
      {
        id: 'fp-m3',
        number: 3,
        title: 'Módulo 3: Convidados Especiais — Mentalidade e Hábitos (ft.)',
        subtitle:
          'Registros públicos complementares voltados à relação entre comportamento, geração de renda e patrimônio.',
        lessons: [
          {
            id: 'fp-3-1',
            code: '3.1',
            title: 'Como Organizar Suas Finanças e Guardar Dinheiro (ft. Thiago Nigro)',
            youtubeId: 'in0XbfQEm2A',
            youtubeUrl: 'https://www.youtube.com/watch?v=in0XbfQEm2A',
            channelName: 'O Primo Rico',
            durationMinutes: 28,
            durationLabel: '28 min',
            language: 'PT-BR',
            speakerIds: ['thiago-nigro'],
            guestIds: ['thiago-nigro'],
            speakerDisplay: 'Thiago Nigro',
            isGuestSession: true,
            description:
              'Sistematização do controle financeiro pessoal e divisão da renda por objetivos distintos para manutenção da regularidade nos aportes.',
            keyTakeaways: [
              'Separação da renda em liberdade, conforto e estudos.',
              'Erros recorrentes que travam o crescimento patrimonial.',
            ],
          },
          {
            id: 'fp-3-2',
            code: '3.2',
            title: 'Mentalidade de Riqueza: Escolhas e Longo Prazo (Bruno Perini ft. Thiago Nigro)',
            youtubeId: 'CNHo74SeTQI',
            youtubeUrl: 'https://www.youtube.com/watch?v=CNHo74SeTQI',
            channelName: 'Os Sócios Podcast',
            durationMinutes: 74,
            durationLabel: '74 min',
            language: 'PT-BR',
            speakerIds: ['bruno-perini'],
            guestIds: ['thiago-nigro'],
            speakerDisplay: 'Bruno Perini & Thiago Nigro',
            isGuestSession: true,
            description:
              'Debate entre Bruno Perini e Thiago Nigro sobre risco calculado, capacidade de trabalho e efeito da paciência na capitalização composta.',
            keyTakeaways: [
              'Relação entre capacidade de geração de renda e velocidade de aporte.',
              'Equilíbrio emocional em momentos de euforia ou pessimismo.',
            ],
          },
          {
            id: 'fp-3-3',
            code: '3.3',
            title: 'O Hábito de Poupar e o Planejamento Financeiro (ft. Leanderson Reis)',
            youtubeId: 'f4-9W5c-QdA',
            youtubeUrl: 'https://www.youtube.com/watch?v=f4-9W5c-QdA',
            channelName: 'Leanderson Reis',
            durationMinutes: 36,
            durationLabel: '36 min',
            language: 'PT-BR',
            speakerIds: [],
            guestIds: ['leanderson-reis'],
            speakerDisplay: 'Leanderson Reis',
            isGuestSession: true,
            description:
              'Estratégias comportamentais aplicadas à regularidade dos aportes e à constituição previsível de reservas financeiras.',
            keyTakeaways: [
              'Gatilhos práticos para consolidar o hábito de poupar.',
              'Estruturação de metas de curto, médio e longo prazo.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'macroeconomia-contas-publicas',
    slug: 'macroeconomia-contas-publicas',
    title: 'Macroeconomia, Contas Públicas e História Econômica do Brasil',
    shortTitle: 'Macroeconomia & Fiscal',
    subtitle:
      'Análise da política fiscal, da dívida pública, da inflação e da produtividade como determinantes do poder de compra e do ambiente econômico.',
    rating: '5,0',
    coverImage: '/assets/images/impressionist-macroeconomia.jpg',
    artStyleNote: 'Pintura impressionista a óleo sobre tela: aqueduto de pedra e cidade ao entardecer sob nuvens escuras e reflexos rosa e branco sobre o rio e vegetação verde.',
    level: 'Intermediário',
    professorIds: ['fabio-giambiagi', 'marcos-lisboa', 'pedro-malan'],
    guestIds: ['paulo-guedes'],
    modules: [
      {
        id: 'mc-m1',
        number: 1,
        title: 'Módulo 1: Orçamento, Dívida Pública e Crescimento',
        subtitle:
          'Exame da estrutura fiscal do Estado brasileiro e dos efeitos do equilíbrio das contas sobre o crescimento.',
        lessons: [
          {
            id: 'mc-1-1',
            code: '1.1',
            title: 'Os Desafios Fiscais do Brasil e a Sustentabilidade da Dívida Pública',
            youtubeId: 'OjPUnu82sLE',
            youtubeUrl: 'https://www.youtube.com/watch?v=OjPUnu82sLE',
            channelName: 'FGV IBRE',
            durationMinutes: 58,
            durationLabel: '58 min',
            language: 'PT-BR',
            speakerIds: ['fabio-giambiagi'],
            guestIds: [],
            speakerDisplay: 'Fabio Giambiagi',
            isGuestSession: false,
            description:
              'Seminário da FGV sobre a dinâmica da dívida pública e as regras fiscais brasileiras, detalhando a relação entre equilíbrio orçamentário e juros estruturais.',
            keyTakeaways: [
              'Equação básica da trajetória Dívida/PIB e resultado primário.',
              'Efeito deslocamento (crowding out) sobre investimentos privados.',
              'Rigidez orçamentária e reformas previdenciárias.',
            ],
          },
          {
            id: 'mc-1-2',
            code: '1.2',
            title: 'Por Que Conter o Crescimento da Dívida Pública Importa',
            youtubeId: 'Yh5Sr9CggBc',
            youtubeUrl: 'https://www.youtube.com/watch?v=Yh5Sr9CggBc',
            channelName: 'Insper / Debate Público',
            durationMinutes: 32,
            durationLabel: '32 min',
            language: 'PT-BR',
            speakerIds: ['fabio-giambiagi'],
            guestIds: [],
            speakerDisplay: 'Fabio Giambiagi',
            isGuestSession: false,
            description:
              'Exposição objetiva dos riscos inflacionários e cambiais associados a desequilíbrios fiscais recorrentes no Brasil.',
            keyTakeaways: [
              'Transmissão de déficits fiscais para a taxa Selic.',
              'Horizonte de planejamento das empresas sob incerteza fiscal.',
            ],
          },
          {
            id: 'mc-1-3',
            code: '1.3',
            title: 'Commodities, Produtividade e Política Econômica',
            youtubeId: 'ppmfKIIy4xE',
            youtubeUrl: 'https://www.youtube.com/watch?v=ppmfKIIy4xE',
            channelName: 'Insper',
            durationMinutes: 64,
            durationLabel: '64 min',
            language: 'PT-BR',
            speakerIds: ['marcos-lisboa'],
            guestIds: [],
            speakerDisplay: 'Marcos Lisboa',
            isGuestSession: false,
            description:
              'Análise de ciclos de commodities e produtividade total dos fatores, destacando o papel das reformas microeconômicas no crescimento sustentado.',
            keyTakeaways: [
              'Diferença entre bonança cíclica de preços e ganho real de produtividade.',
              'Qualidade do gasto público e incentivos institucionais.',
            ],
          },
        ],
      },
      {
        id: 'mc-m2',
        number: 2,
        title: 'Módulo 2: Estabilidade Monetária e Governança Econômica',
        subtitle:
          'Revisão das lições do Plano Real e do papel da credibilidade do Banco Central na proteção da moeda.',
        lessons: [
          {
            id: 'mc-2-1',
            code: '2.1',
            title: 'Gestão da Economia e Fundamentos da Estabilidade',
            youtubeId: 'F17nhoFxVzc',
            youtubeUrl: 'https://www.youtube.com/watch?v=F17nhoFxVzc',
            channelName: 'Casa das Garças / IEPE',
            durationMinutes: 54,
            durationLabel: '54 min',
            language: 'PT-BR',
            speakerIds: ['pedro-malan'],
            guestIds: [],
            speakerDisplay: 'Pedro Malan',
            isGuestSession: false,
            description:
              'Análise da continuidade institucional e do tripé macroeconômico como instrumentos de preservação do poder de compra no longo prazo.',
            keyTakeaways: [
              'Papel do tripé: metas de inflação, câmbio flutuante e superávit primário.',
              'Previsibilidade como ativo econômico de longo prazo.',
            ],
          },
          {
            id: 'mc-2-2',
            code: '2.2',
            title: 'Banco Central, Tesouro e Credibilidade Monetária',
            youtubeId: 'l6XTxOGtiME',
            youtubeUrl: 'https://www.youtube.com/watch?v=l6XTxOGtiME',
            channelName: 'PUC-Rio / Debates',
            durationMinutes: 42,
            durationLabel: '42 min',
            language: 'PT-BR',
            speakerIds: ['pedro-malan'],
            guestIds: [],
            speakerDisplay: 'Pedro Malan',
            isGuestSession: false,
            description:
              'Exame da autonomia técnica da política monetária e de sua coordenação com o ajuste fiscal na ancoragem das expectativas de inflação.',
            keyTakeaways: [
              'Por que credibilidade reduz o custo de ancorar expectativas de inflação.',
              'Limites da política monetária sem respaldo fiscal.',
            ],
          },
          {
            id: 'mc-2-3',
            code: '2.3',
            title: 'Poder Institucional e Orçamento no Estado Brasileiro',
            youtubeId: 'AvOWcKx9gao',
            youtubeUrl: 'https://www.youtube.com/watch?v=AvOWcKx9gao',
            channelName: 'Insper',
            durationMinutes: 48,
            durationLabel: '48 min',
            language: 'PT-BR',
            speakerIds: ['marcos-lisboa'],
            guestIds: [],
            speakerDisplay: 'Marcos Lisboa',
            isGuestSession: false,
            description:
              'Debate sobre vinculações orçamentárias e emendas parlamentares, evidenciando o impacto do desenho institucional sobre o prêmio de risco e os investimentos.',
            keyTakeaways: [
              'Fragmentação do orçamento e seu efeito no prêmio de risco país.',
              'Relevância do controle de despesas obrigatórias.',
            ],
          },
        ],
      },
      {
        id: 'mc-m3',
        number: 3,
        title: 'Módulo 3: Convidados Especiais — Reformas e Mercados (ft.)',
        subtitle:
          'Perspectivas sobre abertura econômica, reformas estruturais e fortalecimento do mercado de capitais.',
        lessons: [
          {
            id: 'mc-3-1',
            code: '3.1',
            title: 'Reformas Estruturais, Estado e Mercado de Capitais (ft. Paulo Guedes)',
            youtubeId: '7dDGy5YHbYc',
            youtubeUrl: 'https://www.youtube.com/watch?v=7dDGy5YHbYc',
            channelName: 'Jovem Pan / Fórum Econômico',
            durationMinutes: 52,
            durationLabel: '52 min',
            language: 'PT-BR',
            speakerIds: [],
            guestIds: ['paulo-guedes'],
            speakerDisplay: 'Paulo Guedes',
            isGuestSession: true,
            description:
              'Palestra sobre juros reais, privatizações, poupança interna e expansão do financiamento privado no mercado de capitais brasileiro.',
            keyTakeaways: [
              'Transição de crédito dirigido estatal para mercado de capitais privado.',
              'Efeitos dos marcos de saneamento, gás e autonomia do Banco Central.',
            ],
          },
          {
            id: 'mc-3-2',
            code: '3.2',
            title: 'O Caminho da Prosperidade e da Liberdade Econômica (ft. Paulo Guedes)',
            youtubeId: 'faQHk_L05hg',
            youtubeUrl: 'https://www.youtube.com/watch?v=faQHk_L05hg',
            channelName: 'Instituto Mises / Fórum',
            durationMinutes: 61,
            durationLabel: '61 min',
            language: 'PT-BR',
            speakerIds: [],
            guestIds: ['paulo-guedes'],
            speakerDisplay: 'Paulo Guedes',
            isGuestSession: true,
            description:
              'Análise histórica comparativa entre modelos de desenvolvimento econômico, com foco em abertura comercial e capital humano.',
            keyTakeaways: [
              'Integração da indústria local às cadeias globais de valor.',
              'Efeito da taxa de juros sobre distribuição de renda.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'value-investing-ciclos',
    slug: 'value-investing-ciclos',
    title: 'Value Investing, Ciclos de Mercado e Ações',
    shortTitle: 'Value Investing & Ações',
    subtitle:
      'Fundamentos do pensamento de segundo nível, margem de segurança e avaliação disciplinada de empresas em diferentes ciclos de mercado.',
    rating: '5,0',
    coverImage: '/assets/images/impressionist-value-investing.jpg',
    artStyleNote: 'Pintura impressionista a óleo sobre tela: ponte de pedra e lago de ninfeias emoldurados por rosas cor-de-rosa, água verde-escura e céu branco-rosado.',
    level: 'Avançado',
    professorIds: ['howard-marks', 'florian-bartunek', 'fernando-ferreira'],
    guestIds: ['guilherme-benchimol'],
    modules: [
      {
        id: 'vi-m1',
        number: 1,
        title: 'Módulo 1: Ciclos, Risco e Pensamento de Segundo Nível',
        subtitle:
          'Filosofia de investimento e controle de risco formulados por Howard Marks para ambientes de incerteza.',
        lessons: [
          {
            id: 'vi-1-1',
            code: '1.1',
            title: 'The Key to Thriving in Uncertain Markets',
            youtubeId: 'A6Onp2cGjNo',
            youtubeUrl: 'https://www.youtube.com/watch?v=A6Onp2cGjNo',
            channelName: 'Oaktree Capital',
            durationMinutes: 44,
            durationLabel: '44 min',
            language: 'EN',
            speakerIds: ['howard-marks'],
            guestIds: [],
            speakerDisplay: 'Howard Marks',
            isGuestSession: false,
            description:
              'Exposição em inglês sobre calibração entre postura defensiva e agressiva conforme o ciclo de mercado e gestão de incerteza.',
            keyTakeaways: [
              'Diferença entre prever o macro e reconhecer onde estamos no ciclo.',
              'Assimetria entre risco de perda permanente e volatilidade.',
            ],
          },
          {
            id: 'vi-1-2',
            code: '1.2',
            title: 'Why You Will Never Know Where the Bottom Is',
            youtubeId: 'jxdZIZ2RQos',
            youtubeUrl: 'https://www.youtube.com/watch?v=jxdZIZ2RQos',
            channelName: 'Oaktree Capital',
            durationMinutes: 36,
            durationLabel: '36 min',
            language: 'EN',
            speakerIds: ['howard-marks'],
            guestIds: [],
            speakerDisplay: 'Howard Marks',
            isGuestSession: false,
            description:
              'Análise sobre alocação gradual em períodos de queda acentuada, disciplina de preço e limitações da tentativa de identificar o fundo exato.',
            keyTakeaways: [
              'Por que tentar acertar o fundo exato paralisa o investidor.',
              'Exigência de maior margem de segurança diante de aversão a risco.',
            ],
          },
        ],
      },
      {
        id: 'vi-m2',
        number: 2,
        title: 'Módulo 2: Análise Fundamentalista e Estratégia de Ações no Brasil',
        subtitle:
          'Critérios de identificação de empresas resilientes e interpretação dos fluxos da bolsa brasileira.',
        lessons: [
          {
            id: 'vi-2-1',
            code: '2.1',
            title: 'Análise Fundamentalista e Cultura Empresarial na Prática',
            youtubeId: 'Hc1aaxi8Nw0',
            youtubeUrl: 'https://www.youtube.com/watch?v=Hc1aaxi8Nw0',
            channelName: 'Constellation / Market Makers',
            durationMinutes: 68,
            durationLabel: '68 min',
            language: 'PT-BR',
            speakerIds: ['florian-bartunek'],
            guestIds: [],
            speakerDisplay: 'Florian Bartunek',
            isGuestSession: false,
            description:
              'Detalhamento da avaliação de vantagens competitivas, retorno sobre capital investido e alinhamento societário em horizontes de longo prazo.',
            keyTakeaways: [
              'Critérios para identificar empresas compostoras de longo prazo.',
              'Importância do alinhamento entre fundadores e minoritários.',
            ],
          },
          {
            id: 'vi-2-2',
            code: '2.2',
            title: 'Onde Investir e Como Ler o Fluxo da Bolsa Brasileira',
            youtubeId: 'rLjw45-AfHI',
            youtubeUrl: 'https://www.youtube.com/watch?v=rLjw45-AfHI',
            channelName: 'XP Investimentos',
            durationMinutes: 45,
            durationLabel: '45 min',
            language: 'PT-BR',
            speakerIds: ['fernando-ferreira'],
            guestIds: [],
            speakerDisplay: 'Fernando Ferreira',
            isGuestSession: false,
            description:
              'Leitura de múltiplos históricos do Ibovespa, fluxo institucional e critérios de seleção setorial no mercado acionário brasileiro.',
            keyTakeaways: [
              'Leitura de múltiplos P/L ajustados e prêmios de risco.',
              'Influência da taxa de juros americana sobre mercados emergentes.',
            ],
          },
          {
            id: 'vi-2-3',
            code: '2.3',
            title: 'Cinco Lições Práticas de Estratégia em Renda Variável',
            youtubeId: 'SeTLdoniNjY',
            youtubeUrl: 'https://www.youtube.com/watch?v=SeTLdoniNjY',
            channelName: 'XP Research',
            durationMinutes: 27,
            durationLabel: '27 min',
            language: 'PT-BR',
            speakerIds: ['fernando-ferreira'],
            guestIds: [],
            speakerDisplay: 'Fernando Ferreira',
            isGuestSession: false,
            description:
              'Síntese de diretrizes sobre gestão de expectativas, rebalanceamento e diversificação geográfica em períodos de alta volatilidade.',
            keyTakeaways: [
              'Rebalanceamento disciplinado de carteira.',
              'Exposição internacional como proteção contra risco local.',
            ],
          },
        ],
      },
      {
        id: 'vi-m3',
        number: 3,
        title: 'Módulo 3: Convidados Especiais — Visão de Longo Prazo (ft.)',
        subtitle:
          'Palestras dedicadas à gestão de recursos, qualidade executiva e geração consistente de valor.',
        lessons: [
          {
            id: 'vi-3-1',
            code: '3.1',
            title: 'Carreira, Sociedade e Construção de Empresas (Florian Bartunek ft. Alex Behring)',
            youtubeId: 'XxvgfZZCUG0',
            youtubeUrl: 'https://www.youtube.com/watch?v=XxvgfZZCUG0',
            channelName: 'Constellation',
            durationMinutes: 71,
            durationLabel: '71 min',
            language: 'PT-BR',
            speakerIds: ['florian-bartunek'],
            guestIds: [],
            speakerDisplay: 'Florian Bartunek',
            isGuestSession: true,
            description:
              'Discussão sobre meritocracia, eficiência operacional e cultura de propriedade como critérios de avaliação da qualidade executiva.',
            keyTakeaways: [
              'Critérios para avaliar qualidade executiva de gestores.',
              'Horizonte de décadas contra ruído trimestral.',
            ],
          },
          {
            id: 'vi-3-2',
            code: '3.2',
            title: '25 Anos Ampliando o Acesso ao Mercado de Ações (ft. Guilherme Benchimol)',
            youtubeId: 'Ye9kzueRSok',
            youtubeUrl: 'https://www.youtube.com/watch?v=Ye9kzueRSok',
            channelName: 'XP Inc.',
            durationMinutes: 39,
            durationLabel: '39 min',
            language: 'PT-BR',
            speakerIds: [],
            guestIds: ['guilherme-benchimol'],
            speakerDisplay: 'Guilherme Benchimol',
            isGuestSession: true,
            description:
              'Relato sobre resiliência operacional, foco no cliente e papel da educação financeira na expansão da base de investidores no Brasil.',
            keyTakeaways: [
              'Educação do investidor como motor de expansão do mercado.',
              'Atuação disciplinada durante crises de liquidez.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'renda-fixa-juros-alocacao',
    slug: 'renda-fixa-juros-alocacao',
    title: 'Renda Fixa, Curva de Juros e Seleção de Fundos',
    shortTitle: 'Renda Fixa & Fundos',
    subtitle:
      'Funcionamento de títulos públicos, marcação a mercado, eficiência tributária e critérios técnicos para seleção de gestoras e fundos.',
    rating: '4,9',
    coverImage: '/assets/images/impressionist-renda-fixa.jpg',
    artStyleNote: 'Pintura impressionista a óleo sobre tela: parapeito de mármore escuro diante de janela aberta para jardim verde, com ampulheta, pergaminhos em fita rosa e camélias.',
    level: 'Intermediário',
    professorIds: ['marilia-fontes', 'luciana-seabra'],
    guestIds: ['felipe-arrais', 'thiago-nigro'],
    modules: [
      {
        id: 'rf-m1',
        number: 1,
        title: 'Módulo 1: Títulos Públicos, Juros Reais e Tributação',
        subtitle:
          'Fundamentos da renda fixa aplicados a estratégias ativas de duration e a posições defensivas.',
        lessons: [
          {
            id: 'rf-1-1',
            code: '1.1',
            title: 'Renda Fixa Estratégica: Pós-Fixados, IPCA+ e Marcação a Mercado',
            youtubeId: 'VZGlgyHpWME',
            youtubeUrl: 'https://www.youtube.com/watch?v=VZGlgyHpWME',
            channelName: 'Nord Research',
            durationMinutes: 48,
            durationLabel: '48 min',
            language: 'PT-BR',
            speakerIds: ['marilia-fontes'],
            guestIds: [],
            speakerDisplay: 'Marilia Fontes',
            isGuestSession: false,
            description:
              'Exposição sobre curva de juros e duration, estabelecendo critérios para escolha entre títulos pós-fixados, prefixados e indexados à inflação.',
            keyTakeaways: [
              'Diferença entre carregar até o vencimento e aproveitar marcação a mercado.',
              'Avaliação do cupom real nas NTN-Bs (Tesouro IPCA+).',
            ],
          },
          {
            id: 'rf-1-2',
            code: '1.2',
            title: 'Eficiência Tributária e Proteção Contra Mordida Fiscal',
            youtubeId: 'A3w4jFM-buQ',
            youtubeUrl: 'https://www.youtube.com/watch?v=A3w4jFM-buQ',
            channelName: 'Nord Research',
            durationMinutes: 31,
            durationLabel: '31 min',
            language: 'PT-BR',
            speakerIds: ['marilia-fontes'],
            guestIds: [],
            speakerDisplay: 'Marilia Fontes',
            isGuestSession: false,
            description:
              'Critérios para comparação de rentabilidade líquida entre títulos tributados e isentos, subordinando o benefício fiscal à análise do risco de crédito.',
            keyTakeaways: [
              'Cálculo de equivalência (gross-up) entre CDB e LCI/LCA.',
              'Análise de risco de crédito privado antes da isenção fiscal.',
            ],
          },
        ],
      },
      {
        id: 'rf-m2',
        number: 2,
        title: 'Módulo 2: Avaliação Técnica de Fundos de Investimento',
        subtitle:
          'Diferenciação entre gestoras consistentes e fundos com estruturas de custo desfavoráveis ao retorno líquido.',
        lessons: [
          {
            id: 'rf-2-1',
            code: '2.1',
            title: 'Cinco Técnicas para Escolher Bons Fundos de Investimento',
            youtubeId: 'xITx6SpqCPM',
            youtubeUrl: 'https://www.youtube.com/watch?v=xITx6SpqCPM',
            channelName: 'Luciana Seabra',
            durationMinutes: 35,
            durationLabel: '35 min',
            language: 'PT-BR',
            speakerIds: ['luciana-seabra'],
            guestIds: [],
            speakerDisplay: 'Luciana Seabra',
            isGuestSession: false,
            description:
              'Método de avaliação de fundos baseado em histórico ajustado ao risco, taxas de administração e alinhamento entre gestores e cotistas.',
            keyTakeaways: [
              'Por que olhar apenas rentabilidade passada induz a erros.',
              'Avaliação de janelas móveis e drawdown máximo.',
            ],
          },
          {
            id: 'rf-2-2',
            code: '2.2',
            title: 'O Impacto Oculto das Taxas de Administração na Renda Fixa',
            youtubeId: 'SancZkE5qXU',
            youtubeUrl: 'https://www.youtube.com/watch?v=SancZkE5qXU',
            channelName: 'Luciana Seabra',
            durationMinutes: 24,
            durationLabel: '24 min',
            language: 'PT-BR',
            speakerIds: ['luciana-seabra'],
            guestIds: [],
            speakerDisplay: 'Luciana Seabra',
            isGuestSession: false,
            description:
              'Demonstração do impacto de taxas de administração elevadas sobre fundos DI simples, acompanhada de comparação com alternativas de menor custo.',
            keyTakeaways: [
              'Patamares razoáveis de taxa para fundos DI referenciados.',
              'Comparação direta com aplicação em Tesouro Selic.',
            ],
          },
        ],
      },
      {
        id: 'rf-m3',
        number: 3,
        title: 'Módulo 3: Convidados Especiais — Juros, Crises e Alocação (ft.)',
        subtitle:
          'Debates públicos sobre proteção patrimonial, ciclos de juros e diversificação de portfólio.',
        lessons: [
          {
            id: 'rf-3-1',
            code: '3.1',
            title: 'Oportunidades em Renda Fixa e Ciclos de Selic (ft. Felipe Arrais)',
            youtubeId: 'JG0UXlOvyXc',
            youtubeUrl: 'https://www.youtube.com/watch?v=JG0UXlOvyXc',
            channelName: 'Felipe Arrais',
            durationMinutes: 41,
            durationLabel: '41 min',
            language: 'PT-BR',
            speakerIds: [],
            guestIds: ['felipe-arrais'],
            speakerDisplay: 'Felipe Arrais',
            isGuestSession: true,
            description:
              'Análise de posicionamento de carteira em cenários de juros elevados e prêmios de risco altos, equilibrando liquidez e disciplina.',
            keyTakeaways: [
              'Leitura do prêmio de juro real em momentos de estresse fiscal.',
              'Equilíbrio entre reserva de liquidez e ativos de risco.',
            ],
          },
          {
            id: 'rf-3-2',
            code: '3.2',
            title: 'Se Não Entender Renda Fixa, Não Entenderá Dinheiro (ft. Thiago Nigro)',
            youtubeId: 'fEp2ANi7dXk',
            youtubeUrl: 'https://www.youtube.com/watch?v=fEp2ANi7dXk',
            channelName: 'O Primo Rico',
            durationMinutes: 33,
            durationLabel: '33 min',
            language: 'PT-BR',
            speakerIds: [],
            guestIds: ['thiago-nigro'],
            speakerDisplay: 'Thiago Nigro',
            isGuestSession: true,
            description:
              'Revisão dos fundamentos matemáticos da renda fixa e de sua função como base de liquidez e equilíbrio em carteiras diversificadas.',
            keyTakeaways: [
              'Relação inversa entre taxas de juros e preços de títulos.',
              'Uso da renda fixa como reserva de oportunidade.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'empreendedorismo-mercado-capitais',
    slug: 'empreendedorismo-mercado-capitais',
    title: 'Empreendedorismo Financeiro, Bancos e Mercado de Capitais',
    shortTitle: 'Bancos & Mercado',
    subtitle:
      'Estudos de caso sobre construção de instituições financeiras, inovação digital, governança e crescimento em escala.',
    rating: '4,9',
    coverImage: '/assets/images/impressionist-bancos-mercado.jpg',
    artStyleNote: 'Pintura impressionista a óleo sobre tela: colunata histórica e avenida europeia após a chuva, refletindo lanternas brancas, céu rosa e árvores verde-escuras.',
    level: 'Intermediário',
    professorIds: ['guilherme-benchimol', 'cristina-junqueira'],
    guestIds: ['felipe-arrais', 'leanderson-reis'],
    modules: [
      {
        id: 'em-m1',
        number: 1,
        title: 'Módulo 1: A Ascensão dos Bancos Digitais e Corretoras',
        subtitle:
          'Análise de casos concretos responsáveis pela transformação do sistema financeiro na América Latina.',
        lessons: [
          {
            id: 'em-1-1',
            code: '1.1',
            title: 'A História e o Modelo da XP por Guilherme Benchimol',
            youtubeId: 'yqLDsxFtDnc',
            youtubeUrl: 'https://www.youtube.com/watch?v=yqLDsxFtDnc',
            channelName: 'XP / PrimoCast',
            durationMinutes: 82,
            durationLabel: '82 min',
            language: 'PT-BR',
            speakerIds: ['guilherme-benchimol'],
            guestIds: [],
            speakerDisplay: 'Guilherme Benchimol',
            isGuestSession: false,
            description:
              'Trajetória da XP desde sua fundação até o IPO na Nasdaq, destacando princípios estratégicos e o impacto da desintermediação bancária no acesso a investimentos.',
            keyTakeaways: [
              'Cursos presenciais de finanças como canal original de aquisição.',
              'Arquitetura aberta de investimentos como diferencial competitivo.',
            ],
          },
          {
            id: 'em-1-2',
            code: '1.2',
            title: 'Bastidores da Construção do Nubank com Cristina Junqueira',
            youtubeId: 'Nm9MfT2pqFw',
            youtubeUrl: 'https://www.youtube.com/watch?v=Nm9MfT2pqFw',
            channelName: 'Nubank / Os Sócios',
            durationMinutes: 76,
            durationLabel: '76 min',
            language: 'PT-BR',
            speakerIds: ['cristina-junqueira'],
            guestIds: [],
            speakerDisplay: 'Cristina Junqueira',
            isGuestSession: false,
            description:
              'Exposição dos desafios regulatórios, da modelagem de risco de crédito e da eficiência tecnológica na expansão do Nubank.',
            keyTakeaways: [
              'Estrutura enxuta de custos em serviços financeiros digitais.',
              'Uso de dados e concessão gradual de crédito.',
            ],
          },
        ],
      },
      {
        id: 'em-m2',
        number: 2,
        title: 'Módulo 2: Expansão Global, Alta Renda e Inteligência Artificial',
        subtitle:
          'Fronteiras tecnológicas, expansão internacional e dinâmica competitiva do setor bancário contemporâneo.',
        lessons: [
          {
            id: 'em-2-1',
            code: '2.1',
            title: 'Expansão Internacional e o Ecossistema Global do Nu',
            youtubeId: 'MysGC2-Fj-Y',
            youtubeUrl: 'https://www.youtube.com/watch?v=MysGC2-Fj-Y',
            channelName: 'Brazil Journal / Fórum',
            durationMinutes: 43,
            durationLabel: '43 min',
            language: 'PT-BR',
            speakerIds: ['cristina-junqueira'],
            guestIds: [],
            speakerDisplay: 'Cristina Junqueira',
            isGuestSession: false,
            description:
              'Análise estratégica sobre internacionalização, alocação de capital e adaptação regulatória na entrada em novos mercados.',
            keyTakeaways: [
              'Critérios para entrada em mercados com baixa bancarização digital.',
              'Disciplina de capital durante expansão geográfica.',
            ],
          },
          {
            id: 'em-2-2',
            code: '2.2',
            title: 'Estratégia de Alta Renda e IA nos Serviços Financeiros',
            youtubeId: 'b2q9BXkXkcQ',
            youtubeUrl: 'https://www.youtube.com/watch?v=b2q9BXkXkcQ',
            channelName: 'InfoMoney / Expert',
            durationMinutes: 38,
            durationLabel: '38 min',
            language: 'PT-BR',
            speakerIds: ['cristina-junqueira'],
            guestIds: [],
            speakerDisplay: 'Cristina Junqueira',
            isGuestSession: false,
            description:
              'Exame da eficiência unitária, da disputa pelo segmento de alta renda e da aplicação de inteligência artificial na personalização e no controle de risco.',
            keyTakeaways: [
              'Eficiência operacional medida por custo de atendimento por cliente.',
              'Personalização de portfólios e análise de risco em escala.',
            ],
          },
        ],
      },
      {
        id: 'em-m3',
        number: 3,
        title: 'Módulo 3: Convidados Especiais — Cenários e Planejamento (ft.)',
        subtitle:
          'Análises sobre crises financeiras, ética de assessoria e critérios fiduciários na tomada de decisão.',
        lessons: [
          {
            id: 'em-3-1',
            code: '3.1',
            title: 'Como Enfrentar Grandes Crises e Proteger Capital (ft. Felipe Arrais)',
            youtubeId: 'e2MuAvlw-ls',
            youtubeUrl: 'https://www.youtube.com/watch?v=e2MuAvlw-ls',
            channelName: 'Grupo Primo / Podcast',
            durationMinutes: 66,
            durationLabel: '66 min',
            language: 'PT-BR',
            speakerIds: [],
            guestIds: ['felipe-arrais'],
            speakerDisplay: 'Felipe Arrais',
            isGuestSession: true,
            description:
              'Debate sobre riscos sistêmicos globais, dívidas soberanas e parâmetros para proteção patrimonial diante de crises de liquidez.',
            keyTakeaways: [
              'Gestão de liquidez em contrações de crédito.',
              'Diversificação além do risco doméstico.',
            ],
          },
          {
            id: 'em-3-2',
            code: '3.2',
            title: 'O Papel do Planejador Financeiro na Economia Real (ft. Leanderson Reis)',
            youtubeId: 'Vp4dJZdGRmw',
            youtubeUrl: 'https://www.youtube.com/watch?v=Vp4dJZdGRmw',
            channelName: 'Dashplan / Serafin',
            durationMinutes: 44,
            durationLabel: '44 min',
            language: 'PT-BR',
            speakerIds: [],
            guestIds: ['leanderson-reis'],
            speakerDisplay: 'Leanderson Reis',
            isGuestSession: true,
            description:
              'Distinção entre planejamento financeiro fiduciário e distribuição de produtos, enfatizando ética na assessoria e diagnóstico patrimonial abrangente.',
            keyTakeaways: [
              'Distinção entre venda de produtos e planejamento fiduciário.',
              'Escuta ativa e diagnóstico patrimonial completo.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'moeda-cripto-sistema-global',
    slug: 'moeda-cripto-sistema-global',
    title: 'Moeda, Criptoativos e Sistema Financeiro Global',
    shortTitle: 'Moeda & Criptoativos',
    subtitle:
      'Exame da política monetária global, do Bitcoin, da tokenização de ativos e das reservas de valor diante da diluição monetária.',
    rating: '5,0',
    coverImage: '/assets/images/impressionist-cripto-global.jpg',
    artStyleNote: 'Pintura impressionista a óleo sobre tela: esfera armilar e globo branco sobre sacada escura diante de porto noturno, céu estrelado e aurora rosa sobre mar verde-profundo.',
    level: 'Avançado',
    professorIds: ['fernando-ulrich', 'samir-kerbage'],
    guestIds: ['howard-marks', 'bruno-perini'],
    modules: [
      {
        id: 'mcrypt-m1',
        number: 1,
        title: 'Módulo 1: Teoria Monetária, Liquidez Global e Bitcoin',
        subtitle:
          'Fundamentos econômicos da moeda fiduciária, da liquidez global e da escassez digital.',
        lessons: [
          {
            id: 'mcrypt-1-1',
            code: '1.1',
            title: 'Ajuste Fiscal, Liquidez Global e os Ciclos do Bitcoin',
            youtubeId: 'b4o8NQs2bk4',
            youtubeUrl: 'https://www.youtube.com/watch?v=b4o8NQs2bk4',
            channelName: 'Fernando Ulrich',
            durationMinutes: 47,
            durationLabel: '47 min',
            language: 'PT-BR',
            speakerIds: ['fernando-ulrich'],
            guestIds: [],
            speakerDisplay: 'Fernando Ulrich',
            isGuestSession: false,
            description:
              'Relação entre expansão monetária global, desequilíbrios fiscais e formação dos ciclos de preço dos ativos digitais.',
            keyTakeaways: [
              'Correlação entre liquidez dos bancos centrais e ativos de risco.',
              'Escassez programada versus expansão de base monetária fiduciária.',
            ],
          },
          {
            id: 'mcrypt-1-2',
            code: '1.2',
            title: 'Anatomia das Quedas e Volatilidade Estrutural em Cripto',
            youtubeId: 'ctextBSFbEs',
            youtubeUrl: 'https://www.youtube.com/watch?v=ctextBSFbEs',
            channelName: 'Fernando Ulrich',
            durationMinutes: 39,
            durationLabel: '39 min',
            language: 'PT-BR',
            speakerIds: ['fernando-ulrich'],
            guestIds: [],
            speakerDisplay: 'Fernando Ulrich',
            isGuestSession: false,
            description:
              'Leitura técnica sobre desalavancagem, psicologia em mercados de baixa e dimensionamento de posição sob alta volatilidade.',
            keyTakeaways: [
              'Por que o tamanho da posição determina a sobrevivência à volatilidade.',
              'Indicadores on-chain e fluxos de liquidez institucional.',
            ],
          },
        ],
      },
      {
        id: 'mcrypt-m2',
        number: 2,
        title: 'Módulo 2: Infraestrutura Institucional, ETFs e Tokenização',
        subtitle:
          'Integração de ativos digitais à infraestrutura financeira regulada por meio de ETFs e tokenização.',
        lessons: [
          {
            id: 'mcrypt-2-1',
            code: '2.1',
            title: 'Bitcoin, Stablecoins, RWAs e Tokenização Global',
            youtubeId: '5K0027aGvvY',
            youtubeUrl: 'https://www.youtube.com/watch?v=5K0027aGvvY',
            channelName: 'Hashdex / Stock Pickers',
            durationMinutes: 55,
            durationLabel: '55 min',
            language: 'PT-BR',
            speakerIds: ['samir-kerbage'],
            guestIds: [],
            speakerDisplay: 'Samir Kerbage',
            isGuestSession: false,
            description:
              'Explicação técnica sobre tokenização de ativos do mundo real (RWA), infraestrutura de liquidação e adoção institucional.',
            keyTakeaways: [
              'Diferença entre reservas digitais descentralizadas e ativos tradicionais tokenizados.',
              'Papel das stablecoins nos pagamentos internacionais.',
            ],
          },
          {
            id: 'mcrypt-2-2',
            code: '2.2',
            title: 'Bitcoin vs. Dólar Americano e Acesso Via Bolsa de Valores',
            youtubeId: 'giL3jrhcCCM',
            youtubeUrl: 'https://www.youtube.com/watch?v=giL3jrhcCCM',
            channelName: 'Hashdex',
            durationMinutes: 42,
            durationLabel: '42 min',
            language: 'PT-BR',
            speakerIds: ['samir-kerbage'],
            guestIds: [],
            speakerDisplay: 'Samir Kerbage',
            isGuestSession: false,
            description:
              'Análise do uso de ETFs regulados em carteiras tradicionais, do debate sobre hegemonia do dólar e das diferenças entre custódia institucional e autocustódia.',
            keyTakeaways: [
              'Custódia em ETFs regulados versus autocustódia.',
              'Impacto de pequena alocação (1% a 5%) na fronteira eficiente.',
            ],
          },
        ],
      },
      {
        id: 'mcrypt-m3',
        number: 3,
        title: 'Módulo 3: Convidados Especiais — Liquidez e Proteção (ft.)',
        subtitle:
          'Análises sobre ciclos globais de juros, mercado de crédito e filosofia de reserva de valor.',
        lessons: [
          {
            id: 'mcrypt-3-1',
            code: '3.1',
            title: 'Global Interest Rates and Credit Outlook in 2026 (ft. Howard Marks)',
            youtubeId: 'iw5c1t7KyoQ',
            youtubeUrl: 'https://www.youtube.com/watch?v=iw5c1t7KyoQ',
            channelName: 'Oaktree Capital',
            durationMinutes: 49,
            durationLabel: '49 min',
            language: 'EN',
            speakerIds: [],
            guestIds: ['howard-marks'],
            speakerDisplay: 'Howard Marks',
            isGuestSession: true,
            description:
              'Exame em inglês da mudança estrutural no regime global de juros e dos efeitos sobre a atratividade do mercado de crédito.',
            keyTakeaways: [
              'Fim da era de juros próximos a zero e efeito nos múltiplos.',
              'Disciplina de risco em portfólios internacionais.',
            ],
          },
          {
            id: 'mcrypt-3-2',
            code: '3.2',
            title: 'Filosofia de Longo Prazo e Reservas de Valor (ft. Bruno Perini)',
            youtubeId: 'qCBWQuhl1T4',
            youtubeUrl: 'https://www.youtube.com/watch?v=qCBWQuhl1T4',
            channelName: 'Você MAIS Rico',
            durationMinutes: 51,
            durationLabel: '51 min',
            language: 'PT-BR',
            speakerIds: ['bruno-perini'],
            guestIds: ['bruno-perini'],
            speakerDisplay: 'Bruno Perini',
            isGuestSession: true,
            description:
              'Análise da combinação entre ativos produtivos geradores de caixa e reservas de valor escassas na proteção patrimonial contra inflação.',
            keyTakeaways: [
              'Combinação entre ativos geradores de caixa e proteção contra diluição monetária.',
              'Constância de longo prazo acima de ruídos de curto prazo.',
            ],
          },
        ],
      },
    ],
  },
];

export const COURSES: Course[] = BASE_COURSES.map((course) => {
  const enrichedExistingModules = course.modules.map((mod) => {
    const modTheme = mod.theme ?? EXISTING_MODULE_THEMES[mod.id] ?? 'financas';
    return {
      ...mod,
      theme: modTheme,
      lessons: mod.lessons.map((lesson) => {
        const lessonTheme = lesson.theme ?? EXISTING_LESSON_THEMES[lesson.id] ?? modTheme;
        return {
          ...lesson,
          theme: lessonTheme,
          playlistTitle: lesson.playlistTitle ?? THEME_META[lessonTheme].labelPt,
        };
      }),
    };
  });

  const extraModules = EXPANDED_MODULES_BY_COURSE[course.id] ?? [];
  const allModules = [...enrichedExistingModules, ...extraModules];

  const allSpeakerIds = new Set(course.professorIds);
  const allGuestIds = new Set(course.guestIds);
  for (const mod of extraModules) {
    for (const lesson of mod.lessons) {
      for (const sid of lesson.speakerIds) {
        if (!allSpeakerIds.has(sid) && !allGuestIds.has(sid)) {
          allGuestIds.add(sid);
        }
      }
      for (const gid of lesson.guestIds) {
        if (!allSpeakerIds.has(gid)) {
          allGuestIds.add(gid);
        }
      }
    }
  }

  return {
    ...course,
    guestIds: Array.from(allGuestIds),
    modules: allModules,
  };
});
