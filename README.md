# Diogo Silas — Finanças

Plataforma web educacional de curadoria aberta em finanças, economia, alocação de ativos, comportamento e estratégia. Construída como Single-Page Application (SPA) em **React 19**, **Vite**, **TypeScript** e **Tailwind CSS v4**, com suporte bilíngue (**PT / EN**), alternância entre temas **Claro** e **Escuro** e persistência exclusivamente local via `localStorage`.

Para a descrição técnica detalhada do funcionamento interno, fluxo de dados, regras de cálculo e modelo de estado, consulte [`arquitetura.md`](./arquitetura.md).

---

## 1. Escopo do Catálogo

- **6 cursos principais:** Finanças Pessoais, Macroeconomia & Fiscal, Value Investing & Ações, Renda Fixa & Fundos, Bancos & Mercado e Moeda & Criptoativos.
- **40 módulos:** 18 módulos base (`courses.ts`) e 22 módulos expandidos (`expandedModules.ts`).
- **136 aulas únicas:** vídeos públicos incorporados do YouTube sem duplicação de `youtubeId`.
- **19 professores e convidados:** perfis com instituição, especialidade, biografia e aulas agrupadas por trilha temática.
- **6 trilhas temáticas (playlists):**
  1. `financas` — Finanças & Investimentos
  2. `mentalidade` — Mentalidade & Filosofia
  3. `rotina` — Rotina & Disciplina
  4. `comportamento` — Mudança de Comportamento & Hábitos
  5. `leitura` — Indicações & Leitura
  6. `carreira` — Carreira, Cultura & Liderança

---

## 2. Estrutura de Diretórios

```text
/
├── README.md                          # Visão geral, catálogo, edição e comandos
├── arquitetura.md                     # Documentação técnica do funcionamento do software
├── index.html                         # Documento HTML base, fontes e metadados
├── metadata.json                      # Nome e descrição do aplicativo
├── package.json                       # Dependências e scripts NPM
├── vite.config.ts                     # Configuração do Vite e Tailwind CSS v4
├── tsconfig.json                      # Configuração do compilador TypeScript
├── public/assets/images/              # Capas corporativas atuais (corp-*.jpg) servidas em /assets/images/*
│   └── versao-anterior/               # Cópia preservada das capas impressionistas anteriores
└── src/
    ├── main.tsx                       # Inicialização da árvore React
    ├── App.tsx                        # Estado global e controle das 5 visualizações
    ├── index.css                      # Tokens de tema, tipografia e utilitários globais
    ├── components/
    │   ├── index.ts                   # Barrel export dos componentes
    │   ├── layout/                    # Header.tsx, Footer.tsx
    │   ├── shared/                    # Identity.tsx, ProfessorAvatar.tsx
    │   ├── home/                      # HeroCarousel.tsx, ProfileBanner.tsx, CourseCard.tsx, AboutSection.tsx
    │   ├── classroom/                 # ClassroomView.tsx
    │   ├── professors/                # ProfessorsView.tsx
    │   ├── ranking/                   # RankingView.tsx
    │   └── profile/                   # ProfileView.tsx
    ├── data/
    │   ├── index.ts                   # Barrel export de dados
    │   ├── cursos/                    # courses.ts, expandedModules.ts
    │   └── professores/               # professors.ts
    ├── i18n/
    │   └── translations.ts            # Textos de interface e localizadores PT/EN
    ├── types/
    │   └── academy.ts                 # Contratos TypeScript do domínio
    └── utils/
        ├── academy.ts                 # Regras de XP, patentes, busca, ranking e playlists
        ├── academy.test.ts            # Testes unitários das regras de negócio
        └── storage.ts                 # Leitura e gravação no localStorage
```

---

## 3. Mapa de Edição Rápida

| Alvo da alteração | Arquivo |
| --- | --- |
| Textos de interface, botões, seção "Sobre" e rodapé (PT/EN) | `src/i18n/translations.ts` |
| Perfil padrão (`nome`, `@handle`, localização, biografia) | `src/utils/storage.ts` (`DEFAULT_PROFILE`) |
| Cursos, capas e módulos base (1 a 3) | `src/data/cursos/courses.ts` |
| Trilhas temáticas, módulos expandidos (4+) e traduções EN desses módulos | `src/data/cursos/expandedModules.ts` |
| Professores, convidados, cargos, instituições e biografias | `src/data/professores/professors.ts` |
| Logotipo institucional e foto padrão do perfil | `src/components/shared/Identity.tsx` |
| Paleta de cores, contraste e tokens dos temas claro/escuro | `src/index.css` |
| Cabeçalho do perfil (imagem de fundo em 100% da área) | `src/components/profile/ProfileView.tsx` |
| Carrossel principal e resumo do perfil na página inicial | `src/components/home/HeroCarousel.tsx`, `ProfileBanner.tsx` |
| Regras de XP, patentes, duração, busca e ranking | `src/utils/academy.ts` |
| Interfaces e tipos de domínio | `src/types/academy.ts` |

---

## 4. Procedimentos de Expansão de Conteúdo

### Inclusão de nova aula
1. Localizar o módulo de destino em `src/data/cursos/courses.ts` (módulos 1 a 3) ou `src/data/cursos/expandedModules.ts` (módulos 4+).
2. Adicionar um item ao array `lessons` com:
   - `id`: identificador único e imutável (preserva progresso salvo no `localStorage`);
   - `code`: numeração exibida (ex.: `'4.5'`);
   - `title`: título da aula;
   - `youtubeId`: identificador do vídeo no YouTube (parâmetro `v=`);
   - `speakerIds` / `guestIds`: IDs existentes em `src/data/professores/professors.ts`;
   - `theme`: `'financas' | 'mentalidade' | 'rotina' | 'comportamento' | 'leitura' | 'carreira'`;
   - `description` e `keyTakeaways`: resumo factual e tópicos principais.

### Inclusão de novo professor ou convidado
1. Adicionar objeto ao array `PROFESSORS` em `src/data/professores/professors.ts` com `id` único em *kebab-case*.
2. Referenciar o `id` em `speakerIds` ou `guestIds` nas aulas correspondentes. O perfil e suas playlists temáticas passam a ser exibidos automaticamente em `ProfessorsView`.

### Substituição de imagens e identidade visual
- Capas de cursos: fotografias corporativas panorâmicas do século XXI armazenadas em `public/assets/images/` (`corp-*.jpg`) e referenciadas como `/assets/images/<arquivo>` em `src/data/cursos/courses.ts`. As capas da versão anterior permanecem preservadas sem exclusão em `public/assets/images/versao-anterior/`.
- Paleta visual padrão (tema escuro): preto profundo (`#050709`), cinza chumbo extremamente escuro (`#0C1015`, `#11171E`, `#18202A`) e destaques em azul ciano (`#22D3EE`, `#67E8F9`, `#0E7490`).
- Logotipo e foto do perfil: ajustar `BRAND_LOGO_SRC` e `USER_PROFILE_PHOTO` em `src/components/shared/Identity.tsx`.
- Cabeçalho de perfil (`src/components/profile/ProfileView.tsx`): imagem de fundo aplicada em 100% da área do cartão superior, com degradê adaptativo controlado pelas variáveis `--profile-cover-*` em `src/index.css`.

---

## 5. Regras de Progresso e Pontuação (XP)

Sem backend ou autenticação externa. Os dados do usuário são persistidos no `localStorage`:

- **Aula concluída:** +100 XP
- **Módulo concluído (bônus):** +200 XP
- **Curso concluído (bônus):** +500 XP
- **Comentário publicado:** +20 XP

A pontuação acumulada define a evolução entre **9 patentes** (de *Aprendiz* a *Sócio do Comitê*) e o posicionamento no ranking geral (99 perfis de referência determinísticos + usuário atual).

---

## 6. Comandos NPM e Testes

```bash
# Instalação das dependências
npm install

# Servidor local de desenvolvimento (porta 3000)
npm run dev

# Checagem estática de tipos (TypeScript)
npm run lint

# Testes unitários das regras de negócio
npx tsx --test src/utils/academy.test.ts

# Compilação de produção (saída em dist/)
npm run build

# Visualização local da compilação de produção
npm run preview
```

---

## 7. Diretrizes de Manutenção

- Manter os arquivos `index.ts` (*barrel exports*) sincronizados ao criar ou mover componentes e módulos de dados.
- Preservar IDs de cursos, módulos e aulas existentes para evitar invalidação de histórico no `localStorage`.
- Executar `npm run lint`, `npx tsx --test src/utils/academy.test.ts` e `npm run build` após alterações estruturais, de conteúdo ou de tradução.
