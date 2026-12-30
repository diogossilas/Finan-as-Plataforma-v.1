# Arquitetura do Software — Diogo Silas | Finanças

Este documento descreve de forma técnica e objetiva o funcionamento interno da aplicação **Diogo Silas — Finanças**: pilha tecnológica, organização modular, fluxo de dados, gerenciamento de estado, persistência local, algoritmos de catálogo/gamificação, internacionalização, estilização e pontos de extensão.

---

## 1. Visão Geral e Pilha Tecnológica

A aplicação é uma **Single-Page Application (SPA)** integralmente executada no navegador (*client-side*), sem servidor de aplicação próprio ou banco de dados externo.

| Camada | Tecnologia | Função |
| --- | --- | --- |
| Interface | React 19 + TypeScript | Componentização declarativa e tipagem estática |
| Bundler / Dev Server | Vite | Empacotamento de módulos, build estático (`dist/`) e servidor local |
| Estilização | Tailwind CSS v4 (`@tailwindcss/vite`) | Classes utilitárias e alternância de tema via `@custom-variant dark` |
| Ícones | `lucide-react` | Iconografia vetorial da interface |
| Mídia de vídeo | YouTube Embed (`iframe`) | Reprodução de aulas públicas referenciadas por `youtubeId` |
| Persistência | `localStorage` | Armazenamento local de progresso, comentários, perfil, tema e idioma |
| Testes unitários | `node:test` executado via `tsx` | Verificação das funções puras de `src/utils/academy.ts` |

---

## 2. Fluxo de Inicialização e Dados

O ciclo de execução inicia em `index.html`, monta o componente raiz em `src/main.tsx` e centraliza o estado da aplicação em `src/App.tsx`.

```text
index.html (fontes + #root)
   └── src/main.tsx
          └── src/App.tsx
                 ├── Estado persistido  <──> src/utils/storage.ts (localStorage)
                 ├── Catálogo bruto     <─── src/data/index.ts
                 │                            ├── cursos/courses.ts (merge de BASE_COURSES + expandedModules.ts)
                 │                            └── professores/professors.ts
                 ├── Localização (i18n) <─── src/i18n/translations.ts
                 ├── Cálculos puros     <─── src/utils/academy.ts
                 └── Visualizações      ───> src/components/index.ts
                                              ├── layout/      (Header, Footer)
                                              ├── home/        (HeroCarousel, ProfileBanner, CourseCard, AboutSection)
                                              ├── classroom/   (ClassroomView)
                                              ├── professors/  (ProfessorsView)
                                              ├── ranking/     (RankingView)
                                              ├── profile/     (ProfileView)
                                              └── shared/      (Identity, ProfessorAvatar)
```

---

## 3. Organização Modular de Pastas

A separação em `src/` segue critérios funcionais e utiliza arquivos `index.ts` (*barrel exports*) para desacoplar os pontos de importação dos arquivos internos.

### 3.1 `src/components/`
- **`layout/`**: moldura persistente em todas as telas (`Header.tsx`, com menu hambúrguer abaixo de `lg` — celular e tablet — exibindo logotipo/nome centralizados e globo, tema e foto de perfil à direita; `Footer.tsx`, com atalhos institucionais).
- **`shared/`**: componentes reutilizáveis (`Identity.tsx`, responsável por logotipo e foto do perfil com fallback inline; `ProfessorAvatar.tsx`, avatar tipográfico com iniciais).
- **`home/`**: composição da página inicial (`HeroCarousel.tsx`, `ProfileBanner.tsx`, `CourseCard.tsx`, `AboutSection.tsx`).
- **`classroom/`**: ambiente de reprodução (`ClassroomView.tsx`), contendo player do YouTube com detecção de término via `postMessage`, contador de 0 a 10s ao concluir aula (com ações de reiniciar, pausar/retomar e avançar), links de legendas e YouTube abaixo da descrição, filtro por trilha temática, navegação entre módulos/aulas e comentários locais sem exibição de XP.
- **`professors/`**: catálogo docente (`ProfessorsView.tsx`), com perfis dos 19 especialistas e agrupamento das aulas em playlists temáticas recolhíveis.
- **`ranking/`**: classificação geral (`RankingView.tsx`), combinando 99 perfis de referência determinísticos com o usuário atual e exibindo os critérios de pontuação XP.
- **`profile/`**: página de perfil (`ProfileView.tsx`), com cabeçalho de fundo em 100% da área do cartão, critérios de pontuação XP na seção Patentes abaixo do painel principal, edição de dados cadastrais e indicadores de progresso.

### 3.2 `src/data/`
- **`cursos/courses.ts`**: define `BASE_COURSES` (6 cursos e 18 módulos base) e executa a consolidação final exportada como `COURSES`.
- **`cursos/expandedModules.ts`**: define `THEME_ORDER`, `THEME_META`, mapeamentos de temas para módulos/aulas base (`EXISTING_MODULE_THEMES`, `EXISTING_LESSON_THEMES`), `EXPANDED_MODULES_BY_COURSE` (22 módulos extras e 95 aulas) e mapas de tradução em inglês desses módulos.
- **`professores/professors.ts`**: array `PROFESSORS` com metadados, vínculos institucionais e biografias dos 19 docentes e convidados.

### 3.3 `src/types/`, `src/i18n/` e `src/utils/`
- **`src/types/academy.ts`**: contratos TypeScript (`Course`, `Module`, `Lesson`, `LessonTheme`, `Professor`, `UserProfile`, `CommentItem`, `RankingEntry`, `AppView`, `ThemeMode`, `Language`).
- **`src/i18n/translations.ts`**: dicionário `UI_TEXT` (`pt` e `en`) e funções puras de adaptação linguística (`getLocalizedCourse`, `getLocalizedProfessor`, `getThemeLabel`, `translateLevel`, `translatePatente`).
- **`src/utils/academy.ts`**: funções puras de agregação, pontuação, patentes, busca textual, agrupamento de playlists e geração do ranking.
- **`src/utils/storage.ts`**: camada de leitura e escrita no `localStorage`, com tratamento defensivo de exceções de cota e parsing JSON.
- **`src/utils/academy.test.ts`**: suíte automatizada de testes unitários para validação das regras de `academy.ts`.

---

## 4. Pipeline de Enriquecimento do Catálogo

Na importação de `COURSES` (`src/data/cursos/courses.ts`), cada curso passa por quatro etapas síncronas em memória:

1. **Classificação dos módulos base:** atribui `theme` via `EXISTING_MODULE_THEMES[mod.id]` (fallback `'financas'`).
2. **Classificação das aulas base:** atribui `theme` via `EXISTING_LESSON_THEMES[lesson.id]` (fallback `modTheme`) e `playlistTitle` a partir de `THEME_META`.
3. **Anexação dos módulos expandidos:** concatena `EXPANDED_MODULES_BY_COURSE[course.id]` aos módulos enriquecidos.
4. **Derivação de convidados (`guestIds`):** percorre os módulos extras e adiciona ao conjunto de convidados todo `speakerId` ou `guestId` que ainda não conste em `professorIds` do curso.

Esse processo produz um catálogo único e consistente contendo **6 cursos, 40 módulos, 136 aulas únicas e 19 especialistas**.

---

## 5. Modelo de Estado e Navegação (`src/App.tsx`)

A aplicação não utiliza roteador baseado em URL. A navegação entre telas é controlada por estado React em `src/App.tsx`:

- `activeView: AppView` (`'home' | 'classroom' | 'professors' | 'ranking' | 'profile'`).
- `selectedCourseId: string`: curso ativo na sala de aula.
- `selectedLessonId: string`: aula ativa na sala de aula.
- `highlightedProfessorId: string | null`: especialista destacado ao navegar a partir de uma aula ou da busca global.
- Estado persistido: `completedIds`, `comments`, `profile`, `theme` e `lang`.

Funções de transição (`handleOpenCourse`, `handleOpenProfessor`) atualizam os identificadores ativos, trocam `activeView` e executam rolagem suave para o topo. Ao abrir um curso sem `lessonId` explícito, a aplicação seleciona automaticamente a primeira aula ainda não concluída (ou a primeira aula do curso).

Todos os dados exibidos passam por `useMemo` para gerar `localizedCourses`, `localizedProfessors` e o índice `localizedProfessorsById` conforme o idioma selecionado.

---

## 6. Persistência Local (`src/utils/storage.ts`)

Cinco chaves independentes são mantidas no `localStorage` do navegador, sincronizadas via `useEffect` em `src/App.tsx`:

| Chave | Tipo armazenado | Valor padrão |
| --- | --- | --- |
| `ds_financas_completed_v1` | `string[]` (IDs de aulas concluídas) | `[]` |
| `ds_financas_comments_v1` | `CommentItem[]` | `[]` |
| `ds_financas_profile_v2` | `UserProfile` | `DEFAULT_PROFILE` |
| `ds_financas_theme_v3` | `'light' \| 'dark'` | `'dark'` |
| `ds_financas_lang_v2` | `'pt' \| 'en'` | `'en'` |

As leituras executam mesclagem com `DEFAULT_PROFILE` no caso do perfil e validação de tipo nas demais chaves. Falhas de acesso ou limite de cota são capturadas silenciosamente para evitar interrupção da interface.

---

## 7. Regras de Negócio e Algoritmos (`src/utils/academy.ts`)

### 7.1 Cálculo de XP e Patentes
- **Pontuação (`XP_RULES`):**
  - Aula concluída válida: **+100 XP** (deduplicada contra IDs existentes em `COURSES` via `Set`).
  - Módulo integralmente concluído: **+200 XP**.
  - Curso integralmente concluído: **+500 XP**.
  - Comentário publicado: **+20 XP**.
- **Patentes (`PATENTES`):** 9 faixas progressivas — `Aprendiz` (0), `Analista Júnior` (400), `Analista Pleno` (950), `Analista Sênior` (1600), `Especialista de Renda` (2500), `Gestor de Carteira` (3600), `Estrategista Macro` (5000), `Diretor de Research` (6800) e `Sócio do Comitê` (9000).
- `getPatenteInfo(xp)` calcula nível atual, próxima patente, percentual concluído no intervalo e XP restante.

### 7.2 Ranking Geral (`buildLeaderboard`)
- `generateSeedStudents()` gera 99 perfis de referência determinísticos combinando `FIRST_NAMES` e `LAST_NAMES` com quantidades decrescentes de aulas, módulos, cursos e comentários.
- `buildLeaderboard()` insere o registro `current-user` com os números reais do usuário, ordena por `xp` decrescente (critérios de desempate: `lessons`, depois `modules`), limita aos 100 primeiros resultados e atribui `rank` sequencial de 1 a 100.

### 7.3 Busca Global (`searchCatalog`)
- Normaliza o termo com `trim().toLowerCase()`.
- Pesquisa em três entidades:
  1. **Professores:** `name`, `institution`, `specialty`.
  2. **Cursos:** `title`, `subtitle`.
  3. **Aulas:** `title`, `speakerDisplay`, `description`, `playlistTitle`, `theme`.
- Retorna no máximo **12 resultados** ordenados por inserção (professores, cursos e aulas).

### 7.4 Playlists por Especialista (`getPlaylistsForSpeaker`)
- Coleta todas as aulas em que o especialista aparece em `speakerIds` ou `guestIds`, distinguindo o papel (`'professor'` ou `'convidado'`).
- Agrupa os registros por `theme` e ordena os grupos segundo `THEME_ORDER`.

---

## 8. Internacionalização (i18n) e Sistema de Temas

### 8.1 Internacionalização (`src/i18n/translations.ts`)
- A alternância entre `'pt'` e `'en'` atualiza `document.documentElement.lang`, `document.title` e todos os seletores de interface via `UI_TEXT[lang]`.
- Cursos, módulos, aulas e perfis de professores são traduzidos sob demanda por `getLocalizedCourse` e `getLocalizedProfessor`, sem mutação dos arrays originais em `src/data/`.

### 8.2 Tokens Visuais e Temas (`src/index.css`)
- Tipografia definida via `@theme`: `Libre Caslon Display` (`--font-display`), `Libre Caslon Text` (`--font-sans`) e `JetBrains Mono` (`--font-mono`).
- O modo escuro é ativado adicionando a classe `dark` em `document.documentElement` (`@custom-variant dark (&:where(.dark, .dark *));`).
- Cores semânticas são declaradas em variáveis CSS em `:root` e sobrescritas em `html.dark` (`--bg-page`, `--bg-surface`, `--bg-elevated`, `--bg-deep`, `--text-ink`, `--accent-rose`, `--accent-green`, `--hero-scrim-*` e `--profile-cover-*`), adotando no tema escuro preto (`#050709`), cinza chumbo extremamente escuro (`#0C1015` / `#11171E` / `#18202A`) e destaques em azul ciano (`#22D3EE` / `#67E8F9` / `#0E7490`).
- No componente `ProfileView.tsx`, a imagem de fundo cobre **100%** do cartão de cabeçalho, recebendo degradê adaptativo composto pelos tokens `--profile-cover-from`, `--profile-cover-via` e `--profile-cover-to` para preservar legibilidade em ambos os temas.

---

## 9. Estratégia de Ativos e Fallbacks

- Capas atuais de cursos residem em `public/assets/images/` (`corp-*.jpg`, fotografias corporativas panorâmicas do século XXI em proporção `4:3`) e são referenciadas por caminho absoluto (`/assets/images/<arquivo>`). As capas impressionistas anteriores permanecem preservadas em `public/assets/images/versao-anterior/`.
- Logotipo institucional (`BRAND_LOGO_SRC`) e foto de perfil (`USER_PROFILE_PHOTO`) são encapsulados em `src/components/shared/Identity.tsx`. Ambos registram handler `onError`:
  - Em falha do logotipo, é renderizado um monograma SVG vetorial.
  - Em falha da foto do usuário, são exibidas as iniciais geradas por `getInitials(name)` sobre gradiente de marca.

---

## 10. Verificação, Build e Extensão Segura

Comandos operacionais na raiz do projeto:

```bash
npm run lint                                # Verificação estática de tipos (tsc --noEmit)
npx tsx --test src/utils/academy.test.ts    # Testes unitários das regras de negócio
npm run build                               # Compilação otimizada em dist/
```

Ao estender o software:
- **Novos cursos ou módulos:** adicionar dados em `src/data/cursos/`, preservando `id`s antigos para manter compatibilidade com o `localStorage`.
- **Novas traduções:** espelhar chaves em `UI_TEXT.pt` e `UI_TEXT.en` em `src/i18n/translations.ts`.
- **Novas telas:** criar pasta dedicada em `src/components/<secao>/` com `index.ts`, reexportar em `src/components/index.ts`, ampliar `AppView` em `src/types/academy.ts` e renderizar condicionalmente em `src/App.tsx`.
