import { Course, Language, Lesson, LessonTheme, Module, Professor } from '../types/academy';
import { EXPANDED_LESSON_EN, EXPANDED_MODULE_EN, THEME_META } from '../data';

export const PATENTE_EN: Record<string, string> = {
  Aprendiz: 'Apprentice',
  'Analista Júnior': 'Junior Analyst',
  'Analista Pleno': 'Mid-Level Analyst',
  'Analista Sênior': 'Senior Analyst',
  'Especialista de Renda': 'Fixed Income Specialist',
  'Gestor de Carteira': 'Portfolio Manager',
  'Estrategista Macro': 'Macro Strategist',
  'Diretor de Research': 'Head of Research',
  'Sócio do Comitê': 'Committee Partner',
};

export const LEVEL_EN: Record<Course['level'], string> = {
  Fundamentos: 'Foundations',
  Intermediário: 'Intermediate',
  Avançado: 'Advanced',
};

export function translatePatente(name: string, lang: Language): string {
  if (lang === 'pt') return name;
  return PATENTE_EN[name] || name;
}

export function translateLevel(level: Course['level'], lang: Language): string {
  if (lang === 'pt') return level;
  return LEVEL_EN[level] || level;
}

export const COURSE_EN: Record<
  string,
  { title: string; shortTitle: string; subtitle: string; rating: string }
> = {
  'financas-pessoais-patrimonio': {
    title: 'Personal Finance & Wealth Building',
    shortTitle: 'Personal Finance',
    subtitle: 'Household budgeting, debt elimination, saving habits, and long-term mindset.',
    rating: '4.9',
  },
  'macroeconomia-contas-publicas': {
    title: 'Macroeconomics, Public Accounts & Brazilian Economic History',
    shortTitle: 'Macroeconomics & Fiscal',
    subtitle: 'Fiscal policy, public debt, inflation, productivity, and monetary stability.',
    rating: '5.0',
  },
  'value-investing-ciclos': {
    title: 'Value Investing, Market Cycles & Equities',
    shortTitle: 'Value Investing & Equities',
    subtitle: 'Second-level thinking, margin of safety, fundamental analysis, and equity strategy.',
    rating: '5.0',
  },
  'renda-fixa-juros-alocacao': {
    title: 'Fixed Income, Yield Curve & Fund Selection',
    shortTitle: 'Fixed Income & Funds',
    subtitle: 'Treasury bonds, mark-to-market pricing, tax efficiency, and manager evaluation.',
    rating: '4.9',
  },
  'empreendedorismo-mercado-capitais': {
    title: 'Financial Entrepreneurship, Banking & Capital Markets',
    shortTitle: 'Banking & Markets',
    subtitle: 'Building financial institutions, digital banking innovation, governance, and scale.',
    rating: '4.9',
  },
  'moeda-cripto-sistema-global': {
    title: 'Money, Crypto Assets & the Global Financial System',
    shortTitle: 'Money & Crypto Assets',
    subtitle: 'Global monetary policy, Bitcoin, asset tokenization, ETFs, and stores of value.',
    rating: '5.0',
  },
};

export const MODULE_EN: Record<string, { title: string; subtitle: string }> = {
  'fp-m1': {
    title: 'Module 1: Diagnosis, Budgeting, and Becoming Debt-Free',
    subtitle: 'Practical fundamentals to turn income into savings.',
  },
  'fp-m2': {
    title: 'Module 2: Contribution Discipline & First Investments',
    subtitle: 'Monthly allocation routine and compounding mindset.',
  },
  'fp-m3': {
    title: 'Module 3: Special Guests — Mindset and Habits (ft.)',
    subtitle: 'Additional public YouTube lectures on behavior and wealth.',
  },
  'mc-m1': {
    title: 'Module 1: Budget, Public Debt, and Growth',
    subtitle: 'The fiscal anatomy of the Brazilian state.',
  },
  'mc-m2': {
    title: 'Module 2: Monetary Stability & Economic Governance',
    subtitle: 'Lessons from the Real Plan and Central Bank credibility.',
  },
  'mc-m3': {
    title: 'Module 3: Special Guests — Reforms and Markets (ft.)',
    subtitle: 'Perspectives on economic openness and private capital markets.',
  },
  'vi-m1': {
    title: 'Module 1: Cycles, Risk, and Second-Level Thinking',
    subtitle: 'Howard Marks’ investment philosophy and risk control.',
  },
  'vi-m2': {
    title: 'Module 2: Fundamental Analysis and Equity Strategy in Brazil',
    subtitle: 'Selecting compounding businesses and reading market flows.',
  },
  'vi-m3': {
    title: 'Module 3: Special Guests — Long-Term Vision (ft.)',
    subtitle: 'Lectures on asset management and lasting value creation.',
  },
  'rf-m1': {
    title: 'Module 1: Sovereign Bonds, Real Rates, and Taxes',
    subtitle: 'Mastering active and defensive fixed income.',
  },
  'rf-m2': {
    title: 'Module 2: Technical Evaluation of Investment Funds',
    subtitle: 'Separating consistent managers from expensive products.',
  },
  'rf-m3': {
    title: 'Module 3: Special Guests — Rates, Crises, and Allocation (ft.)',
    subtitle: 'Public debates on capital protection and diversification.',
  },
  'em-m1': {
    title: 'Module 1: The Rise of Digital Banks and Brokerages',
    subtitle: 'Real cases of scale across Latin American financial systems.',
  },
  'em-m2': {
    title: 'Module 2: Global Expansion, High-Income Strategy, and AI',
    subtitle: 'New frontiers in banking technology and competition.',
  },
  'em-m3': {
    title: 'Module 3: Special Guests — Macro Scenarios and Planning (ft.)',
    subtitle: 'Talks on financial crises, advisory ethics, and decision-making.',
  },
  'mcrypt-m1': {
    title: 'Module 1: Monetary Theory, Global Liquidity, and Bitcoin',
    subtitle: 'Economic foundations of fiat currency and scarce digital assets.',
  },
  'mcrypt-m2': {
    title: 'Module 2: Institutional Infrastructure, ETFs, and Tokenization',
    subtitle: 'How digital assets integrate with regulated markets.',
  },
  'mcrypt-m3': {
    title: 'Module 3: Special Guests — Liquidity and Protection (ft.)',
    subtitle: 'Perspectives on global rate cycles and store-of-value philosophy.',
  },
};

export const LESSON_EN: Record<
  string,
  { title: string; description: string; keyTakeaways: string[] }
> = {
  'fp-1-1': {
    title: 'How to Have Money Left Over Every Month (Financial Cleanup)',
    description:
      'Three-step practical method to audit recurring expenses, reorder priorities, and free up monthly investment cash flow.',
    keyTakeaways: [
      'Separating essential expenses, lifestyle spending, and freedom goals.',
      'Cutting hidden recurring waste from the monthly budget.',
      'Automating investment transfers at the start of each month.',
    ],
  },
  'fp-1-2': {
    title: 'Objective Strategy to Get Out of Debt and Rebuild Credit',
    description:
      'Mapping effective interest rates, renegotiating expensive liabilities, and following a clear sequence to eliminate debt.',
    keyTakeaways: [
      'Ranking every debt by Total Effective Cost (CET).',
      'Replacing high-interest revolving credit with cheaper credit lines.',
      'Building a starter buffer before accelerating debt payoffs.',
    ],
  },
  'fp-1-3': {
    title: 'Practical Finance: What Actually Builds Wealth',
    description:
      'In-depth discussion on consumption choices, family alignment, renting vs. buying, and long-term balance sheet efficiency.',
    keyTakeaways: [
      'Distinguishing high income from genuine net worth accumulation.',
      'How fixed lifestyle costs affect long-term financial freedom.',
      'Joint financial planning for couples and families.',
    ],
  },
  'fp-2-1': {
    title: 'What to Do Every Time You Receive Your Paycheck',
    description:
      'Framework for splitting income across fixed expenses, present enjoyment, and cash-generating assets.',
    keyTakeaways: [
      'Paying yourself first before discretionary spending.',
      'Setting a minimum savings rate toward financial independence.',
      'Preventing lifestyle inflation as income grows.',
    ],
  },
  'fp-2-2': {
    title: 'Essential Guide to Start Investing with Small Amounts',
    description:
      'First steps to move beyond traditional savings accounts and choose safe, liquid instruments.',
    keyTakeaways: [
      'Daily liquidity criteria for an emergency fund.',
      'Comparing savings accounts, CDBs, and Treasury Selic bonds.',
      'Why consistency matters most on your first contributions.',
    ],
  },
  'fp-3-1': {
    title: 'How to Organize Your Finances and Save Money (ft. Thiago Nigro)',
    description:
      'Guest lesson with Thiago Nigro on simplifying financial tracking and allocating money into goal-based buckets.',
    keyTakeaways: [
      'Splitting income into freedom, comfort, and education buckets.',
      'Common mistakes that stall wealth accumulation.',
    ],
  },
  'fp-3-2': {
    title: 'Wealth Mindset: Choices and the Long Term (Bruno Perini ft. Thiago Nigro)',
    description:
      'Dialogue between Bruno Perini and Thiago Nigro on calculated risk-taking, career focus, and patience with compounding.',
    keyTakeaways: [
      'Linking earning capacity with contribution velocity.',
      'Emotional discipline during market euphoria and pessimism.',
    ],
  },
  'fp-3-3': {
    title: 'The Saving Habit and Financial Planning (ft. Leanderson Reis)',
    description:
      'Leanderson Reis shares behavioral strategies to keep contributions consistent and build reserves smoothly.',
    keyTakeaways: [
      'Practical triggers to build a lasting saving habit.',
      'Structuring short-, medium-, and long-term goals.',
    ],
  },
  'mc-1-1': {
    title: 'Brazil’s Fiscal Challenges and Public Debt Sustainability',
    description:
      'FGV seminar with Fabio Giambiagi on public debt dynamics, fiscal rules, and their impact on structural interest rates.',
    keyTakeaways: [
      'Core equation of Debt/GDP trajectory and primary balance.',
      'Crowding-out effects on private sector investment.',
      'Budget rigidity and social security reforms.',
    ],
  },
  'mc-1-2': {
    title: 'Why Containing Public Debt Expansion Matters',
    description:
      'Clear overview of inflation and currency risks driven by persistent fiscal deficits.',
    keyTakeaways: [
      'How fiscal imbalances transmit into the Selic benchmark rate.',
      'Corporate planning horizons under fiscal uncertainty.',
    ],
  },
  'mc-1-3': {
    title: 'Commodities, Productivity, and Economic Policy',
    description:
      'Marcos Lisboa examines commodity cycles, total factor productivity, and microeconomic reforms in Brazil.',
    keyTakeaways: [
      'Cyclical commodity booms vs. genuine productivity gains.',
      'Public spending quality and institutional incentives.',
    ],
  },
  'mc-2-1': {
    title: 'Economic Management and Foundations of Stability',
    description:
      'Pedro Malan reflects on institutional continuity and the macroeconomic tripod to safeguard purchasing power.',
    keyTakeaways: [
      'Role of the macroeconomic tripod: inflation targeting, floating FX, and primary surplus.',
      'Predictability as a long-term economic asset.',
    ],
  },
  'mc-2-2': {
    title: 'Central Bank, Treasury, and Monetary Credibility',
    description:
      'Reflections on technical monetary autonomy and coordination with fiscal adjustment.',
    keyTakeaways: [
      'Why credibility lowers the cost of anchoring inflation expectations.',
      'Limits of monetary policy without fiscal backing.',
    ],
  },
  'mc-2-3': {
    title: 'Institutional Power and Budgeting in the Brazilian State',
    description:
      'Discussion on budget earmarks, congressional amendments, and how institutional design affects investors.',
    keyTakeaways: [
      'Budget fragmentation and its impact on country risk premiums.',
      'Importance of controlling mandatory public expenditures.',
    ],
  },
  'mc-3-1': {
    title: 'Structural Reforms, State Role, and Capital Markets (ft. Paulo Guedes)',
    description:
      'Guest lecture by Paulo Guedes on real interest rates, privatization, domestic savings, and private financing.',
    keyTakeaways: [
      'Shifting from state-led credit toward private capital markets.',
      'Impact of sanitation, gas, and Central Bank autonomy reforms.',
    ],
  },
  'mc-3-2': {
    title: 'The Path to Prosperity and Economic Freedom (ft. Paulo Guedes)',
    description:
      'Historical analysis of development models, trade openness, and human capital.',
    keyTakeaways: [
      'Integrating domestic industry into global value chains.',
      'Effect of high interest rates on income distribution.',
    ],
  },
  'vi-1-1': {
    title: 'The Key to Thriving in Uncertain Markets',
    description:
      'Howard Marks explains how investors calibrate defensive versus aggressive posture according to where we stand in the cycle.',
    keyTakeaways: [
      'Distinguishing macro forecasting from recognizing cycle position.',
      'Asymmetry between permanent capital loss and volatility.',
    ],
  },
  'vi-1-2': {
    title: 'Why You Will Never Know Where the Bottom Is',
    description:
      'Lesson on scaling into panic sell-offs, contrarian psychology, and price discipline.',
    keyTakeaways: [
      'Why trying to time the exact inflection point is futile.',
      'Demanding a wider margin of safety during risk aversion.',
    ],
  },
  'vi-2-1': {
    title: 'Fundamental Analysis and Business Culture in Practice',
    description:
      'Florian Bartunek details how to evaluate competitive moats, partner alignment, and return on invested capital (ROIC).',
    keyTakeaways: [
      'Identifying long-term compounding companies.',
      'Why alignment between founders and minority shareholders matters.',
    ],
  },
  'vi-2-2': {
    title: 'Where to Invest and How to Read Brazilian Equity Flows',
    description:
      'Fernando Ferreira reviews historical Ibovespa multiples, institutional flows, and sector positioning criteria.',
    keyTakeaways: [
      'Interpreting adjusted P/E multiples and equity risk premiums.',
      'How U.S. interest rates influence emerging equity markets.',
    ],
  },
  'vi-2-3': {
    title: 'Five Practical Lessons on Equity Strategy',
    description:
      'Concise takeaways on expectation management, geographic diversification, and staying disciplined through turbulence.',
    keyTakeaways: [
      'Disciplined portfolio rebalancing.',
      'International exposure as a buffer against local risk.',
    ],
  },
  'vi-3-1': {
    title: 'Careers, Partnerships, and Building Companies (Florian Bartunek ft. Alex Behring)',
    description:
      'Conversation on meritocracy, operational efficiency, and an owner-investor perspective in global businesses.',
    keyTakeaways: [
      'Criteria for evaluating executive leadership.',
      'Multi-decade horizon versus quarterly noise.',
    ],
  },
  'vi-3-2': {
    title: '25 Years Expanding Access to the Stock Market (ft. Guilherme Benchimol)',
    description:
      'Guilherme Benchimol shares lessons on resilience and client-first culture in developing Brazil’s equity market.',
    keyTakeaways: [
      'Investor education as the main engine of market expansion.',
      'Navigating liquidity crises with discipline.',
    ],
  },
  'rf-1-1': {
    title: 'Strategic Fixed Income: Floating, IPCA+, and Mark-to-Market',
    description:
      'Comprehensive session with Marilia Fontes on the yield curve, duration, and timing fixed vs. inflation-linked bonds.',
    keyTakeaways: [
      'Holding to maturity versus capturing mark-to-market gains.',
      'Evaluating real yield coupons on inflation-linked NTN-B bonds.',
    ],
  },
  'rf-1-2': {
    title: 'Tax Efficiency and Protecting Returns from Fiscal Drag',
    description:
      'How to compare after-tax yields between taxed bonds and tax-exempt instruments (LCI, LCA, CRI, CRA, debentures).',
    keyTakeaways: [
      'Using gross-up math to compare CDBs against LCI/LCA.',
      'Assessing private credit risk before chasing tax exemptions.',
    ],
  },
  'rf-2-1': {
    title: 'Five Techniques to Select Strong Investment Funds',
    description:
      'Objective criteria by Luciana Seabra to evaluate risk-adjusted track records, management fees, and manager alignment.',
    keyTakeaways: [
      'Why standalone past returns often mislead investors.',
      'Inspecting rolling return windows and maximum drawdown.',
    ],
  },
  'rf-2-2': {
    title: 'The Hidden Drag of Management Fees in Fixed Income',
    description:
      'Case study showing how high fees erode simple DI funds and which alternatives deliver stronger net returns.',
    keyTakeaways: [
      'Reasonable fee ceilings for Treasury-linked DI funds.',
      'Direct comparison with Treasury Selic bonds.',
    ],
  },
  'rf-3-1': {
    title: 'Fixed Income Opportunities and Selic Rate Cycles (ft. Felipe Arrais)',
    description:
      'Felipe Arrais discusses positioning in high-rate environments, risk premiums, and discipline across Brazilian fixed income.',
    keyTakeaways: [
      'Reading real interest premiums during fiscal stress.',
      'Balancing cash reserves and risk assets.',
    ],
  },
  'rf-3-2': {
    title: 'If You Don’t Understand Fixed Income, You Don’t Understand Money (ft. Thiago Nigro)',
    description:
      'Clear walkthrough of the math behind fixed income as the foundation of any diversified portfolio.',
    keyTakeaways: [
      'Inverse relationship between yields and bond prices.',
      'Using fixed income as an opportunity reserve.',
    ],
  },
  'em-1-1': {
    title: 'The Story and Operating Model of XP by Guilherme Benchimol',
    description:
      'From a small office in Porto Alegre to a Nasdaq IPO: core strategic principles behind banking disintermediation.',
    keyTakeaways: [
      'In-person financial courses as the original customer acquisition channel.',
      'Open investment architecture as a competitive edge.',
    ],
  },
  'em-1-2': {
    title: 'Inside the Building of Nubank with Cristina Junqueira',
    description:
      'Cristina Junqueira recounts regulatory hurdles, credit risk modeling, and a technology-driven efficiency culture.',
    keyTakeaways: [
      'Lean cost structures in digital financial services.',
      'Data analytics and gradual credit underwriting.',
    ],
  },
  'em-2-1': {
    title: 'International Expansion and Nu’s Global Ecosystem',
    description:
      'Strategic conversation on cross-border expansion, capital allocation, and regulatory adaptation in new markets.',
    keyTakeaways: [
      'Entry criteria for markets with low digital banking penetration.',
      'Capital discipline during geographic expansion.',
    ],
  },
  'em-2-2': {
    title: 'High-Income Strategy and AI in Financial Services',
    description:
      'Interview on unit economics, intelligent cross-sell, and competing in the high-income client segment.',
    keyTakeaways: [
      'Operational efficiency measured by cost to serve.',
      'Scaling portfolio personalization and risk analytics.',
    ],
  },
  'em-3-1': {
    title: 'Navigating Major Crises and Protecting Capital (ft. Felipe Arrais)',
    description:
      'Extended debate on global systemic risks, sovereign debt, and strategic preparation for investors and founders.',
    keyTakeaways: [
      'Managing liquidity during credit contractions.',
      'Diversifying beyond single-country risk.',
    ],
  },
  'em-3-2': {
    title: 'The Role of the Financial Planner in the Real Economy (ft. Leanderson Reis)',
    description:
      'Direct look at fiduciary financial planning, ethics, and measurable impact on household decisions.',
    keyTakeaways: [
      'Product distribution versus fiduciary planning.',
      'Active listening and comprehensive balance-sheet diagnosis.',
    ],
  },
  'mcrypt-1-1': {
    title: 'Fiscal Adjustment, Global Liquidity, and Bitcoin Cycles',
    description:
      'Fernando Ulrich connects global monetary expansion, fiscal imbalances, and cyclical behavior in digital assets.',
    keyTakeaways: [
      'Correlation between central bank liquidity and risk assets.',
      'Programmed scarcity versus fiat base expansion.',
    ],
  },
  'mcrypt-1-2': {
    title: 'Anatomy of Drawdowns and Structural Volatility in Crypto',
    description:
      'Technical look at deleveraging cycles, bear-market psychology, and position sizing.',
    keyTakeaways: [
      'Why position sizing determines survival through volatility.',
      'On-chain indicators and institutional liquidity flows.',
    ],
  },
  'mcrypt-2-1': {
    title: 'Bitcoin, Stablecoins, RWAs, and Global Tokenization',
    description:
      'Samir Kerbage explains real-world asset (RWA) tokenization, settlement rails, and institutional adoption.',
    keyTakeaways: [
      'Decentralized digital reserves versus tokenized traditional assets.',
      'Role of stablecoins in cross-border payments.',
    ],
  },
  'mcrypt-2-2': {
    title: 'Bitcoin vs. the U.S. Dollar and Stock Exchange Access',
    description:
      'Analysis of regulated ETFs in traditional portfolios and their interplay with U.S. dollar dominance.',
    keyTakeaways: [
      'Regulated ETF custody versus self-custody trade-offs.',
      'How a 1% to 5% allocation shifts the efficient frontier.',
    ],
  },
  'mcrypt-3-1': {
    title: 'Global Interest Rates and Credit Outlook in 2026 (ft. Howard Marks)',
    description:
      'Howard Marks discusses the structural shift in global interest-rate regimes and credit market opportunities.',
    keyTakeaways: [
      'End of the zero-rate era and its impact on valuations.',
      'Risk discipline across global portfolios.',
    ],
  },
  'mcrypt-3-2': {
    title: 'Long-Term Philosophy and Stores of Value (ft. Bruno Perini)',
    description:
      'Discussion on building inflation-resilient wealth by combining productive assets and hard stores of value.',
    keyTakeaways: [
      'Cash-flowing assets alongside protection against currency debasement.',
      'Long-term consistency over short-term market noise.',
    ],
  },
};

export const PROFESSOR_EN: Record<
  string,
  { shortRole: string; specialty: string; bio: string }
> = {
  'thiago-nigro': {
    shortRole: 'Financial Educator & Founder',
    specialty: 'Wealth Building & Mindset',
    bio: 'Graduated in International Relations from ESPM, began in financial markets at age 18 as an advisor and partner before creating O Primo Rico. Founder of Grupo Primo — encompassing education and finance companies such as Finclass — host of PrimoCast, and author of the bestseller "From Thousand to Million".',
  },
  'howard-marks': {
    shortRole: 'Co-Chairman & Value Investor',
    specialty: 'Market Cycles & Risk Management',
    bio: 'Wharton economics graduate and University of Chicago MBA, began at Citibank in 1969 leading research and high-yield debt. Co-founded Oaktree Capital Management in 1995, a global leader in credit and distressed assets. Renowned for his investor memos and author of "The Most Important Thing" and "Mastering the Market Cycle".',
  },
  'guilherme-benchimol': {
    shortRole: 'Founder & Chairman of the Board',
    specialty: 'Capital Markets & Entrepreneurship',
    bio: 'Economics graduate from UFRJ who moved to Porto Alegre in 2001 and founded XP Investimentos in a small office with in-person courses and independent advisory. Under his leadership, XP challenged traditional banking, went public on Nasdaq in 2019, and became XP Inc., where he serves as Chairman.',
  },
  'gustavo-cerbasi': {
    shortRole: 'Financial Planner & Author',
    specialty: 'Family Planning & Independence',
    bio: 'Public Administration graduate from FGV-SP with a Master’s in Finance from USP, practicing as consultant and educator since 1999. Pioneer of financial education in Brazil and author of classics including "Smart Couples Grow Rich Together" and "The Wealth of a Simple Life".',
  },
  'cristina-junqueira': {
    shortRole: 'Co-Founder & Executive',
    specialty: 'Digital Banking & Financial Scale',
    bio: 'Production Engineering bachelor’s and master’s from USP with a Kellogg MBA, worked in strategy consulting and Itaú Unibanco before co-founding Nubank in 2013. Led operations, technology scale, and Latin American expansion across one of the world’s largest digital financial platforms.',
  },
  'bruno-perini': {
    shortRole: 'Educator & Content Director',
    specialty: 'Store of Value & Asset Allocation',
    bio: 'Military Sciences graduate from AMAN who served as an Army artillery officer before moving into entrepreneurship. Founded Você MAIS Rico in 2013 focusing on store-of-value philosophy, Austrian economics, and diversification. Partner at Grupo Primo and co-host of Os Sócios.',
  },
  'samir-kerbage': {
    shortRole: 'Chief Investment Officer',
    specialty: 'Crypto Assets, ETFs & Tokenization',
    bio: 'Computer Engineer from IME with over 15 years of experience in market infrastructure and quantitative strategies. Co-founder and global CIO at Hashdex since 2018, led the launch of Brazil’s first regulated crypto ETF (HASH11) and directs research on asset tokenization.',
  },
  'fernando-ferreira': {
    shortRole: 'Chief Strategist',
    specialty: 'Equity Strategy & Global Allocation',
    bio: 'Business graduate from FGV-SP and CFA charterholder who spent roughly 16 years at Bank of America Merrill Lynch across New York, London, and São Paulo. Recognized in Institutional Investor rankings, leads research and equity strategy at XP Investimentos.',
  },
  'marilia-fontes': {
    shortRole: 'Co-Founder & Fixed Income Analyst',
    specialty: 'Interest Rates, Sovereign Bonds & Credit',
    bio: 'Economist with a Master’s from Insper, began in 2008 at Itaú Hedge Funds and managed fixed income and FX portfolios at Mauá Capital and Kondor. Known for demystifying yield curves and mark-to-market pricing, she co-founded Nord Research and authored "Fixed Income Is NOT Fixed!".',
  },
  'florian-bartunek': {
    shortRole: 'Portfolio Manager & Co-Founder',
    specialty: 'Fundamental Analysis & Long Term',
    bio: 'Business graduate from PUC-Rio who rose early at Banco Pactual as head of equity research and partner. Co-founded Constellation Asset Management in 1998 with a long-term fundamental approach to durable competitive moats and co-edited the "Outliers" ("Fora da Curva") book series.',
  },
  'fabio-giambiagi': {
    shortRole: 'Economist & Researcher',
    specialty: 'Public Finance & Fiscal Policy',
    bio: 'UFRJ economist with a Master’s in Economics and career official at BNDES since 1984, serving as Chief Economist (2018–2021) as well as roles at the IDB and Ministry of Planning. FGV IBRE associate researcher and author or editor of over 45 books on fiscal policy and public debt.',
  },
  'luciana-seabra': {
    shortRole: 'Fund Specialist & Journalist',
    specialty: 'Fund Selection & Independence',
    bio: 'Journalist, Unicamp Master’s in Economics, CNPI analyst, and CFP® planner who covered investment funds at Valor Econômico and received a CVM investor education award. Founded independent research house Spiti in 2019 and leads independent fund analysis at Indê.',
  },
  'marcos-lisboa': {
    shortRole: 'Economist & Academic',
    specialty: 'Productivity, Reforms & Institutions',
    bio: 'Ph.D. in Economics from the University of Pennsylvania, taught at Stanford, FGV, and UFRJ. Served as Secretary of Economic Policy at Brazil’s Ministry of Finance (2003–2005), executive at Itaú Unibanco, and president of Insper for nearly a decade.',
  },
  'pedro-malan': {
    shortRole: 'Economist & Former Finance Minister',
    specialty: 'Monetary Stability & Macroeconomics',
    bio: 'PUC-Rio engineer and Ph.D. in Economics from UC Berkeley who served at the World Bank, IDB, and UN before leading Brazil’s external debt negotiations. Chaired the Central Bank (1993–1994) during the Real Plan launch and served two full terms as Finance Minister (1995–2002).',
  },
  'fernando-ulrich': {
    shortRole: 'Economist & Educator',
    specialty: 'Money, Bitcoin & Global Liquidity',
    bio: 'Business graduate from PUCRS with a Master’s in Austrian Economics from Universidad Rey Juan Carlos (Madrid). Author of the pioneering 2014 book "Bitcoin: Money in the Digital Age", former XP chief economist, and director of Follow the Money.',
  },
  'nathalia-arcuri': {
    shortRole: 'Financial Educator & Founder',
    specialty: 'Personal Finance & Debt Freedom',
    bio: 'Journalist from FMU and former TV reporter who founded Me Poupe! in 2015, transforming financial literacy into one of the world’s largest digital personal-finance education platforms focused on getting out of debt and starting to invest.',
  },
  'paulo-guedes': {
    shortRole: 'Economist & Former Economy Minister',
    specialty: 'Structural Reforms & Free Markets',
    bio: 'UFMG graduate, FGV Master’s, and Ph.D. in Economics from the University of Chicago who taught at FGV, PUC-Rio, and IMPA and co-founded Banco Pactual, JGP, and IBMEC. As Minister of Economy (2019–2022), advanced pension reform, Central Bank autonomy, and capital market expansion.',
  },
  'felipe-arrais': {
    shortRole: 'Finance & Strategy Specialist',
    specialty: 'Macro Regimes, Fixed Income & Crises',
    bio: 'Management Engineering graduate from UFABC with studies at Middlesex University London and CNPI certification, active in financial markets since 2015 focusing on global funds, interest-rate cycles, crisis readiness, and international asset allocation.',
  },
  'leanderson-reis': {
    shortRole: 'Financial Planner & Entrepreneur',
    specialty: 'Financial Organization & Saving Habits',
    bio: 'Electrical Engineer, CFP® planner, and CVM consultant with over 15 years guiding families in behavioral finance and wealth organization. Founded GFAI and Serafin, co-founded Dashplan, lectures in graduate programs, and authored "We’ll Buy It on the Way Back".',
  },
};

export function getLocalizedCourse(course: Course, lang: Language): Course {
  if (lang === 'pt') return course;
  const tr = COURSE_EN[course.id];
  if (!tr) return course;
  return {
    ...course,
    title: tr.title,
    shortTitle: tr.shortTitle,
    subtitle: tr.subtitle,
    rating: tr.rating,
    modules: course.modules.map((m) => getLocalizedModule(m, lang)),
  };
}

export function getLocalizedModule(mod: Module, lang: Language): Module {
  if (lang === 'pt') return mod;
  const tr = MODULE_EN[mod.id] || EXPANDED_MODULE_EN[mod.id];
  if (!tr) {
    return {
      ...mod,
      lessons: mod.lessons.map((l) => getLocalizedLesson(l, lang)),
    };
  }
  return {
    ...mod,
    title: tr.title,
    subtitle: tr.subtitle,
    lessons: mod.lessons.map((l) => getLocalizedLesson(l, lang)),
  };
}

export function getLocalizedLesson(lesson: Lesson, lang: Language): Lesson {
  if (lang === 'pt') return lesson;
  const tr = LESSON_EN[lesson.id] || EXPANDED_LESSON_EN[lesson.id];
  const localizedPlaylist =
    lesson.theme ? THEME_META[lesson.theme].labelEn : lesson.playlistTitle;
  if (!tr) {
    return {
      ...lesson,
      playlistTitle: localizedPlaylist,
    };
  }
  return {
    ...lesson,
    title: tr.title,
    description: tr.description ?? lesson.description,
    keyTakeaways: tr.keyTakeaways ?? lesson.keyTakeaways,
    playlistTitle: localizedPlaylist,
    durationLabel: lesson.durationLabel.replace(' min', ' min'),
  };
}

export function getThemeLabel(theme: LessonTheme, lang: Language, short = false): string {
  const meta = THEME_META[theme];
  if (!meta) return theme;
  if (lang === 'en') return short ? meta.shortEn : meta.labelEn;
  return short ? meta.shortPt : meta.labelPt;
}

export function getLocalizedProfessor(prof: Professor, lang: Language): Professor {
  if (lang === 'pt') return prof;
  const tr = PROFESSOR_EN[prof.id];
  if (!tr) return prof;
  return {
    ...prof,
    shortRole: tr.shortRole,
    specialty: tr.specialty,
    bio: tr.bio,
  };
}

export const UI_TEXT = {
  pt: {
    brandFull: 'Diogo Silas — Finanças',
    nav: {
      home: 'Início',
      courses: 'Cursos',
      professors: 'Professores',
      ranking: 'Ranking',
      profile: 'Perfil',
    },
    searchPlaceholder: 'Pesquisar no acervo...',
    searchMobilePlaceholder: 'Pesquisar cursos, aulas, temas ou professores...',
    noResults: 'Nenhum resultado encontrado para',
    noResultsShort: 'Nenhum resultado.',
    themeToDark: 'Ativar tema escuro',
    themeToLight: 'Ativar tema claro',
    langSwitchLabel: 'Switch to English',
    langButton: 'EN',
    carousel: {
      overviewTag: 'Visão Geral · Perfil',
      levelPrefix: 'Nível',
      rankSuffix: 'º lugar',
      lessons: 'aulas',
      modules: 'módulos',
      courses: 'cursos',
      comments: 'comentários',
      xp: 'XP',
      patenteOf: (lvl: number, total: number) => `Patente ${lvl} de ${total}`,
      nextLabel: 'Próxima patente:',
      maxPatente: 'Patente máxima atingida',
      baseToFinal: (name: string) => `Da base até ${name}`,
      slidesLabel: 'Seletor de destaques',
      slideProfile: 'Destaque 1: Perfil',
    },
    coursesSection: {
      heading: 'Cursos e Trilhas',
      summary: (coursesCount: number, lessonsCount: number) =>
        `${coursesCount} cursos · ${lessonsCount} aulas`,
      progress: 'Progresso',
      lessonsLabel: 'aulas',
    },
    aboutSection: {
      heading: 'Sobre a Plataforma',
      statCourses: 'Cursos',
      statModules: 'Módulos',
      statLessons: 'Aulas',
      statProfessors: 'Professores e convidados',
      p1: 'A plataforma Diogo Silas — Finanças sistematiza aulas públicas do YouTube em percursos gratuitos e progressivos. O conteúdo abrange orçamento doméstico, macroeconomia, renda fixa, análise de ações, bancos digitais, criptoativos, mentalidade, rotina, comportamento e indicações de leitura.',
      p2: 'Progresso de aulas, comentários, pontuação e preferências de exibição são armazenados localmente no navegador via localStorage. O usuário pode retomar qualquer curso exatamente do último ponto registrado.',
      howTitle: 'Estrutura e funcionamento',
      steps: [
        {
          title: 'Seleção de curso.',
          body: 'Cada capa na página inicial direciona à sala de aula correspondente, com módulos ordenados por tema e progressão.',
        },
        {
          title: 'Busca unificada.',
          body: 'O campo de busca no cabeçalho localiza cursos, aulas, trilhas temáticas e professores em tempo real.',
        },
        {
          title: 'Pontuação e Ranking.',
          body: 'O avanço em aulas, módulos, cursos e comentários soma pontos exibidos no Ranking e no Perfil.',
        },
        {
          title: 'Gestão de perfil.',
          body: 'A seção Perfil consolida patente atual, dados editáveis, estatísticas gerais e percentual de conclusão por curso.',
        },
      ],
    },
    footer: {
      desc: 'Aulas públicas do YouTube organizadas em cursos gratuitos de finanças, economia, comportamento, leitura e investimentos.',
      navTitle: 'Navegação',
      aboutTitle: 'Sobre o Acervo',
      aboutDesc:
        'Progresso, comentários e pontuação permanecem salvos no navegador local. Os vídeos pertencem aos respectivos canais e autores.',
      copyright: '© 2026 Diogo Silas — Finanças.',
      aboutLink: 'Sobre',
    },
    professorsView: {
      back: 'Voltar ao início',
      title: 'Professores e Convidados',
      subtitle: (count: number) =>
        `Catálogo de ${count} economistas, gestores e educadores. As aulas são agrupadas em playlists temáticas: finanças, mentalidade, rotina, mudança de comportamento, leitura e carreira.`,
      allTab: (count: number) => `Todos (${count})`,
      profTab: 'Professores',
      guestTab: 'Convidados',
      guestLabel: 'Convidado',
      filterPlaceholder: 'Filtrar por nome, obra ou tema...',
      empty: 'Nenhum especialista corresponde ao filtro informado.',
      lessonsCount: (count: number) => `Aulas (${count}):`,
      playlistsLabel: (playlists: number, lessons: number) =>
        `${playlists} ${playlists === 1 ? 'playlist' : 'playlists'} · ${lessons} ${lessons === 1 ? 'aula' : 'aulas'}`,
      allThemesTab: 'Todos os temas',
      guestSuffix: ' (convidado)',
    },
    rankingView: {
      back: 'Voltar ao início',
      title: 'Ranking — Top 100',
      subtitle:
        'Classificação geral dos 100 primeiros participantes com base no XP acumulado em aulas, módulos, cursos concluídos e comentários.',
      yourPos: 'Posição atual',
      lessons: 'Aulas',
      findMe: 'Localizar posição',
      levelOf: (lvl: number, total: number) => `Nível ${lvl} de ${total}`,
      totalScore: 'Pontuação Total',
      criteriaLessons: (xp: number) => `Aulas (+${xp} XP)`,
      criteriaModules: (xp: number) => `Módulos (+${xp} XP)`,
      criteriaCourses: (xp: number) => `Cursos (+${xp} XP)`,
      criteriaComments: (xp: number) => `Comentários (+${xp} XP)`,
      nextLevel: (name: string) => `Próximo nível: ${name}`,
      maxLevel: 'Nível máximo atingido',
      xpRemaining: (xp: number, name: string) =>
        `Restam ${xp} XP para atingir ${name}.`,
      tableTitle: 'Classificação Geral (1 a 100)',
      searchPlaceholder: 'Filtrar por nome ou posição...',
      emptySearch: (q: string) =>
        `Nenhum participante encontrado para “${q}”.`,
      cols: {
        rank: '#',
        student: 'Estudante',
        lessons: 'Aulas',
        modules: 'Módulos',
        courses: 'Cursos',
        comments: 'Comentários',
        xp: 'XP Total',
      },
      youTag: '(Atual)',
    },
    profileView: {
      back: 'Voltar ao início',
      editBtn: 'Editar perfil',
      tabs: {
        overview: 'Visão Geral',
        ranks: 'Patentes',
        edit: 'Editar Dados',
      },
      stats: {
        lessons: 'aulas concluídas',
        courses: 'cursos concluídos',
        comments: 'comentários',
        xp: 'XP total',
      },
      overviewTitle: 'Progresso por Curso',
      overviewSub:
        'Percentual de conclusão registrado localmente em cada trilha.',
      completedSummary: (done: number, total: number) => `${done} de ${total} concluídos`,
      continueBtn: 'Continuar',
      startBtn: 'Iniciar',
      completionLabel: 'Conclusão',
      ranksTitle: 'Hierarquia de Patentes',
      ranksSub:
        'A progressão ocorre pelo acúmulo de XP em aulas, módulos, cursos e comentários.',
      xpRulesTitle: 'Critérios de pontuação',
      currentLabel: 'Patente atual',
      unlockedLabel: 'Desbloqueada',
      xpFrom: (xp: number) => `A partir de ${xp.toLocaleString('pt-BR')} XP`,
      editTitle: 'Editar dados do perfil',
      editSub:
        'As alterações são gravadas exclusivamente no navegador local.',
      fieldName: 'Nome exibido',
      fieldHandle: 'Identificador',
      fieldLocation: 'Localização',
      fieldBio: 'Biografia curta',
      savedNotice: 'Alterações salvas no navegador',
      saveBtn: 'Salvar perfil',
    },
    classroomView: {
      back: 'Voltar aos cursos',
      openYoutube: (channel: string) => `Abrir no YouTube (${channel})`,
      subtitlesAvailable: 'Legendas em inglês disponíveis',
      guestBadge: 'Convidado',
      markDone: 'Concluir aula',
      doneLabel: 'Concluída',
      aboutLesson: 'Conteúdo da aula',
      coursePrefix: 'Curso:',
      keyTopics: 'Pontos principais',
      speakers: 'Professores e convidados',
      prevLesson: 'Aula anterior',
      nextLesson: 'Próxima aula',
      commentsHeading: (count: number) => `Comentários (${count})`,
      commentPlaceholder:
        'Registre uma dúvida, anotação ou síntese desta aula...',
      commentError: 'Informe o texto do comentário antes de enviar.',
      commentPostingAs: (name: string) => `Publicando como ${name}`,
      sendComment: 'Publicar',
      progressLabel: (done: number, total: number, pct: number) =>
        `Progresso: ${done}/${total} (${pct}%)`,
      collapseAll: 'Recolher tudo',
      expandAll: 'Expandir tudo',
      completeAndNext: 'Concluir e avançar',
      completeFinal: 'Concluir aula final',
      allThemesTab: 'Todos',
      emptyTheme: 'Nenhum módulo desta trilha neste curso.',
      countdownCompleted: 'Aula concluída',
      countdownCourseCompleted: 'Curso concluído',
      countdownNextIn: (sec: number) => `Próxima aula em ${sec}s`,
      countdownPaused: 'Contagem pausada',
      countdownElapsed: (sec: number) => `${sec}s / 10s`,
      countdownCourseDoneBody: 'Todas as aulas deste curso foram concluídas.',
      countdownRestart: 'Reiniciar aula',
      countdownPause: 'Pausar',
      countdownResume: 'Retomar',
      countdownGoNext: 'Ir para a próxima aula',
      countdownBackCourses: 'Voltar aos cursos',
    },
  },
  en: {
    brandFull: 'Diogo Silas — Finance',
    nav: {
      home: 'Home',
      courses: 'Courses',
      professors: 'Professors',
      ranking: 'Ranking',
      profile: 'Profile',
    },
    searchPlaceholder: 'Search...',
    searchMobilePlaceholder: 'Search courses, lessons, or professors...',
    noResults: 'No results found for',
    noResultsShort: 'No results.',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    langSwitchLabel: 'Mudar para Português',
    langButton: 'PT',
    carousel: {
      overviewTag: 'Overview · Profile',
      levelPrefix: 'Level',
      rankSuffix: ' rank',
      lessons: 'lessons',
      modules: 'modules',
      courses: 'courses',
      comments: 'comments',
      xp: 'XP',
      patenteOf: (lvl: number, total: number) => `Rank ${lvl} of ${total}`,
      nextLabel: 'Next:',
      maxPatente: 'Max rank',
      baseToFinal: (name: string) => `Base to ${name}`,
      slidesLabel: 'Slide selector',
      slideProfile: 'Slide 1: Profile',
    },
    coursesSection: {
      heading: 'Courses',
      summary: (coursesCount: number, lessonsCount: number) =>
        `${coursesCount} courses · ${lessonsCount} lessons`,
      progress: 'Progress',
      lessonsLabel: 'lessons',
    },
    aboutSection: {
      heading: 'About the Platform',
      statCourses: 'Courses',
      statModules: 'Modules',
      statLessons: 'Lessons',
      statProfessors: 'Professors & guests',
      p1: 'Diogo Silas — Finance organizes public YouTube lectures into free, structured learning paths, covering personal budgeting, macroeconomics, fixed income, and equity analysis.',
      p2: 'Your progress, notes, and score stay saved locally in your browser so you can resume any course right where you left off.',
      howTitle: 'How it works',
      steps: [
        {
          title: 'Pick a course.',
          body: 'Select any course cover above to open its modules and watch lessons in sequence.',
        },
        {
          title: 'Find topics fast.',
          body: 'Use the top search bar to locate courses, lessons, or professors.',
        },
        {
          title: 'Earn Ranking points.',
          body: 'Progress across lessons, modules, courses, and comments adds XP tracked in Ranking and Profile.',
        },
        {
          title: 'Track your profile.',
          body: 'Check your current rank, edit your profile details, and follow completion percentage by course.',
        },
      ],
    },
    footer: {
      desc: 'Public YouTube lectures organized into free courses on finance, economics, and investing.',
      navTitle: 'Navigation',
      aboutTitle: 'About Content',
      aboutDesc:
        'Course progress, comments, and points remain saved in this browser. Videos belong to their respective channels and speakers.',
      copyright: '© 2026 Diogo Silas — Finance.',
      aboutLink: 'About',
    },
    professorsView: {
      back: 'Back to home',
      title: 'Professors & Guests',
      subtitle: (count: number) =>
        `Explore thematic playlists from all ${count} specialists — going beyond finance into mindset, routine, behavior change, reading picks, and career.`,
      allTab: (count: number) => `All (${count})`,
      profTab: 'Professors',
      guestTab: 'Guests',
      guestLabel: 'Guest',
      filterPlaceholder: 'Filter by name or topic...',
      empty: 'No speaker matched your filter.',
      lessonsCount: (count: number) => `Lessons (${count}):`,
      playlistsLabel: (playlists: number, lessons: number) =>
        `${playlists} ${playlists === 1 ? 'playlist' : 'playlists'} · ${lessons} ${lessons === 1 ? 'lesson' : 'lessons'}`,
      allThemesTab: 'All themes',
      guestSuffix: ' (guest)',
    },
    rankingView: {
      back: 'Back to home',
      title: 'Top 100 Leaderboard',
      subtitle:
        'Overall leaderboard of the top 100 learners, scored across completed lessons, modules, courses, and comments.',
      yourPos: 'Your rank',
      lessons: 'Lessons',
      findMe: 'Find my rank',
      levelOf: (lvl: number, total: number) => `Level ${lvl} of ${total}`,
      totalScore: 'Total Score',
      criteriaLessons: (xp: number) => `Lessons (+${xp} XP)`,
      criteriaModules: (xp: number) => `Modules (+${xp} XP)`,
      criteriaCourses: (xp: number) => `Courses (+${xp} XP)`,
      criteriaComments: (xp: number) => `Comments (+${xp} XP)`,
      nextLevel: (name: string) => `Next rank: ${name}`,
      maxLevel: 'Highest rank reached',
      xpRemaining: (xp: number, name: string) => `${xp} XP remaining to reach ${name}.`,
      tableTitle: 'Overall Ranking (1 to 100)',
      searchPlaceholder: 'Search name or rank...',
      emptySearch: (q: string) => `No learner found for “${q}”.`,
      cols: {
        rank: '#',
        student: 'Learner',
        lessons: 'Lessons',
        modules: 'Modules',
        courses: 'Courses',
        comments: 'Comments',
        xp: 'Total XP',
      },
      youTag: '(You)',
    },
    profileView: {
      back: 'Back to home',
      editBtn: 'Edit profile',
      tabs: {
        overview: 'Overview',
        ranks: 'Ranks',
        edit: 'Edit Details',
      },
      stats: {
        lessons: 'lessons completed',
        courses: 'courses completed',
        comments: 'comments',
        xp: 'total XP',
      },
      overviewTitle: 'Course Progress',
      overviewSub: 'Saved progress across each course.',
      completedSummary: (done: number, total: number) => `${done}/${total} completed`,
      continueBtn: 'Continue',
      startBtn: 'Start',
      completionLabel: 'Completion',
      ranksTitle: 'Rank Hierarchy',
      ranksSub: 'Advance by earning XP from lessons, modules, courses, and comments.',
      xpRulesTitle: 'XP Scoring Rules',
      currentLabel: 'Current rank',
      unlockedLabel: 'Unlocked',
      xpFrom: (xp: number) => `From ${xp.toLocaleString('en-US')} XP`,
      editTitle: 'Edit profile',
      editSub: 'Changes stay saved in this browser.',
      fieldName: 'Display name',
      fieldHandle: 'Handle',
      fieldLocation: 'Location',
      fieldBio: 'Bio',
      savedNotice: 'Profile saved in browser',
      saveBtn: 'Save profile',
    },
    classroomView: {
      back: 'Back to courses',
      openYoutube: (channel: string) => `Watch on YouTube (${channel})`,
      subtitlesAvailable: 'English subtitles available',
      guestBadge: 'Special guest',
      markDone: 'Complete lesson',
      doneLabel: 'Completed',
      aboutLesson: 'About this lesson',
      coursePrefix: 'Course:',
      keyTopics: 'Key topics',
      speakers: 'Professors & guests',
      prevLesson: 'Previous lesson',
      nextLesson: 'Next lesson',
      commentsHeading: (count: number) => `Comments (${count})`,
      commentPlaceholder: 'Write a question or note about this lesson...',
      commentError: 'Please write a comment before submitting.',
      commentPostingAs: (name: string) => `Posting as ${name}`,
      sendComment: 'Post comment',
      progressLabel: (done: number, total: number, pct: number) =>
        `Progress: ${done}/${total} (${pct}%)`,
      collapseAll: 'Collapse all',
      expandAll: 'Expand all',
      completeAndNext: 'Complete and next lesson',
      completeFinal: 'Complete final lesson',
      allThemesTab: 'All',
      emptyTheme: 'No modules in this track.',
      countdownCompleted: 'Lesson completed',
      countdownCourseCompleted: 'Course completed',
      countdownNextIn: (sec: number) => `Next lesson in ${sec}s`,
      countdownPaused: 'Countdown paused',
      countdownElapsed: (sec: number) => `${sec}s / 10s`,
      countdownCourseDoneBody: 'All lessons in this course have been completed.',
      countdownRestart: 'Restart lesson',
      countdownPause: 'Pause',
      countdownResume: 'Resume',
      countdownGoNext: 'Go to next lesson',
      countdownBackCourses: 'Back to courses',
    },
  },
} as const;
