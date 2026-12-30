import React, { useState } from 'react';
import { ArrowLeft, Award, Search } from 'lucide-react';
import { Course, Language, RankingEntry, UserProfile } from '../../types/academy';
import {
  buildLeaderboard,
  calculateXP,
  getAllLessons,
  getAllModulesCount,
  getCompletedCoursesCount,
  getCompletedModulesCount,
  getPatenteInfo,
  getTotalCompletedHours,
  XP_RULES,
} from '../../utils/academy';
import { translatePatente, UI_TEXT } from '../../i18n/translations';

interface RankingViewProps {
  courses: Course[];
  completedIds: string[];
  commentsCount: number;
  profile: UserProfile;
  onBackHome: () => void;
  lang: Language;
}

const RankingTable: React.FC<{
  entries: RankingEntry[];
  lang: Language;
}> = ({ entries, lang }) => {
  const t = UI_TEXT[lang];
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';

  return (
    <div className="overflow-x-auto rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)]">
      <table className="w-full min-w-[700px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-[var(--border-main)] bg-[var(--bg-elevated)] text-xs font-semibold text-[var(--text-heading)]">
            <th className="w-16 px-4 py-3">{t.rankingView.cols.rank}</th>
            <th className="px-4 py-3">{t.rankingView.cols.student}</th>
            <th className="px-4 py-3 text-right">{t.rankingView.cols.lessons}</th>
            <th className="px-4 py-3 text-right">{t.rankingView.cols.modules}</th>
            <th className="px-4 py-3 text-right">{t.rankingView.cols.courses}</th>
            <th className="px-4 py-3 text-right">{t.rankingView.cols.comments}</th>
            <th className="px-4 py-3 text-right">{t.rankingView.cols.xp}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-soft)]">
          {entries.map((entry) => {
            const isTop1 = entry.rank === 1;
            const isTop2 = entry.rank === 2;
            const isTop3 = entry.rank === 3;

            return (
              <tr
                key={entry.id}
                id={entry.isCurrentUser ? 'minha-posicao-ranking' : undefined}
                className={
                  entry.isCurrentUser
                    ? 'bg-[var(--bg-highlight)] text-[var(--text-ink)]'
                    : isTop1
                    ? 'bg-[var(--bg-highlight-soft)] text-[var(--text-ink)]'
                    : 'text-[var(--text-ink)] hover:bg-[var(--bg-elevated)]'
                }
              >
                <td className="px-4 py-3 font-mono text-xs font-bold tabular-nums">
                  <span
                    className={
                      isTop1
                        ? 'text-[var(--accent-gold-text)]'
                        : isTop2
                        ? 'text-[var(--text-heading)]'
                        : isTop3
                        ? 'text-[var(--accent-crimson)]'
                        : 'text-[var(--text-muted)]'
                    }
                  >
                    {String(entry.rank).padStart(entry.rank >= 100 ? 3 : 2, '0')}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                        entry.isCurrentUser
                          ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] ring-2 ring-[var(--accent-gold)]'
                          : isTop1
                          ? 'bg-[#0891B2] text-white'
                          : isTop2
                          ? 'bg-[#1E293B] text-[#67E8F9]'
                          : isTop3
                          ? 'bg-[#0E7490] text-white'
                          : 'bg-[var(--bg-elevated)] text-[var(--text-body)]'
                      }`}
                    >
                      {entry.initials}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate font-semibold text-[var(--text-ink)]">
                        {entry.name}
                        {entry.isCurrentUser && (
                          <span className="ml-2 text-xs font-bold text-[var(--accent-crimson)]">
                            {t.rankingView.youTag}
                          </span>
                        )}
                      </span>
                      <span className="block text-xs text-[var(--text-muted)]">
                        {translatePatente(entry.patente, lang)}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[var(--text-body)]">
                  {entry.lessons}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[var(--text-body)]">
                  {entry.modules}
                </td>
                <td className="px-4 py-3 text-right font-mono font-medium tabular-nums text-[var(--accent-olive)]">
                  {entry.courses}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-[var(--text-muted)]">
                  {entry.comments}
                </td>
                <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-[var(--accent-gold-text)]">
                  {entry.xp.toLocaleString(locale)} XP
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export const RankingView: React.FC<RankingViewProps> = ({
  courses,
  completedIds,
  commentsCount,
  profile,
  onBackHome,
  lang,
}) => {
  const [filterQuery, setFilterQuery] = useState('');
  const t = UI_TEXT[lang];
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';

  const totalLessons = getAllLessons(courses).length;
  const totalModules = getAllModulesCount(courses);
  const completedLessonsCount = completedIds.length;
  const completedModulesCount = getCompletedModulesCount(courses, completedIds);
  const completedCoursesCount = getCompletedCoursesCount(courses, completedIds);
  const totalXp = calculateXP(courses, completedIds, commentsCount);
  const totalHours = getTotalCompletedHours(courses, completedIds);
  const patente = getPatenteInfo(totalXp);
  const patenteDisplay = translatePatente(patente.name, lang);
  const nextPatenteDisplay = patente.nextName
    ? translatePatente(patente.nextName, lang)
    : null;

  const leaderboard = buildLeaderboard(
    profile,
    totalXp,
    completedLessonsCount,
    totalHours,
    completedModulesCount,
    completedCoursesCount,
    commentsCount
  );
  const userRank = leaderboard.find((e) => e.isCurrentUser)?.rank ?? 100;

  const normalizedFilter = filterQuery.trim().toLowerCase();
  const filteredLeaderboard = normalizedFilter
    ? leaderboard.filter(
        (entry) =>
          entry.name.toLowerCase().includes(normalizedFilter) ||
          translatePatente(entry.patente, lang).toLowerCase().includes(normalizedFilter) ||
          String(entry.rank).includes(normalizedFilter)
      )
    : leaderboard;

  const scrollToUser = () => {
    const el = document.getElementById('minha-posicao-ranking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] text-sm font-medium text-[var(--text-body)] transition-colors hover:text-[var(--text-heading)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t.rankingView.back}</span>
      </button>

      <div className="mt-5 flex flex-col justify-between gap-6 border-b border-[var(--border-main)] pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-serif-display text-3xl font-bold text-[var(--text-heading)] sm:text-4xl">
            {t.rankingView.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-body)]">
            {t.rankingView.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono tabular-nums">
          <div>
            <span className="block font-sans text-xs text-[var(--text-muted)]">
              {t.rankingView.yourPos}
            </span>
            <span className="text-2xl font-bold text-[var(--accent-crimson)]">#{userRank}</span>
          </div>
          <div>
            <span className="block font-sans text-xs text-[var(--text-muted)]">
              {t.rankingView.lessons}
            </span>
            <span className="text-2xl font-bold text-[var(--text-heading)]">
              {completedLessonsCount}/{totalLessons}
            </span>
          </div>
          <button
            type="button"
            onClick={scrollToUser}
            className="cursor-pointer rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] px-3.5 py-2 font-sans text-xs font-semibold text-[var(--text-heading)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-elevated)]"
          >
            {t.rankingView.findMe}
          </button>
        </div>
      </div>

      {/* Patente & XP Criteria */}
      <section className="mt-8 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] p-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-[5px] border border-[var(--accent-gold)] bg-[var(--bg-elevated)] text-[var(--accent-gold-text)]">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                {t.rankingView.levelOf(patente.level, patente.totalLevels)}
              </p>
              <h2 className="font-serif-display text-2xl font-bold text-[var(--text-heading)]">
                {patenteDisplay}
              </h2>
            </div>
          </div>

          <div className="text-left font-mono tabular-nums md:text-right">
            <p className="font-sans text-xs text-[var(--text-muted)]">
              {t.rankingView.totalScore}
            </p>
            <p className="text-2xl font-bold text-[var(--accent-crimson)]">
              {totalXp.toLocaleString(locale)} XP
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 border-y border-[var(--border-soft)] py-4 font-mono tabular-nums sm:grid-cols-4">
          <div>
            <span className="block font-sans text-xs text-[var(--text-muted)]">
              {t.rankingView.criteriaLessons(XP_RULES.lesson)}
            </span>
            <span className="mt-0.5 block text-sm font-semibold text-[var(--text-ink)]">
              {completedLessonsCount}/{totalLessons} · {completedLessonsCount * XP_RULES.lesson} XP
            </span>
          </div>
          <div>
            <span className="block font-sans text-xs text-[var(--text-muted)]">
              {t.rankingView.criteriaModules(XP_RULES.module)}
            </span>
            <span className="mt-0.5 block text-sm font-semibold text-[var(--text-ink)]">
              {completedModulesCount}/{totalModules} · {completedModulesCount * XP_RULES.module} XP
            </span>
          </div>
          <div>
            <span className="block font-sans text-xs text-[var(--text-muted)]">
              {t.rankingView.criteriaCourses(XP_RULES.course)}
            </span>
            <span className="mt-0.5 block text-sm font-semibold text-[var(--accent-olive)]">
              {completedCoursesCount}/{courses.length} ·{' '}
              {completedCoursesCount * XP_RULES.course} XP
            </span>
          </div>
          <div>
            <span className="block font-sans text-xs text-[var(--text-muted)]">
              {t.rankingView.criteriaComments(XP_RULES.comment)}
            </span>
            <span className="mt-0.5 block text-sm font-semibold text-[var(--text-ink)]">
              {commentsCount} · {commentsCount * XP_RULES.comment} XP
            </span>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between font-mono text-xs tabular-nums text-[var(--text-body)]">
            <span className="font-sans">
              {nextPatenteDisplay
                ? t.rankingView.nextLevel(nextPatenteDisplay)
                : t.rankingView.maxLevel}
            </span>
            <span>{patente.progressToNextPct}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-[5px] bg-[var(--bg-deep)]">
            <div
              className="h-full bg-[var(--accent-gold)] transition-all duration-300"
              style={{ width: `${patente.progressToNextPct}%` }}
            />
          </div>
          {nextPatenteDisplay && (
            <p className="mt-2 font-mono text-xs tabular-nums text-[var(--text-muted)]">
              {t.rankingView.xpRemaining(patente.xpToNext, nextPatenteDisplay)}
            </p>
          )}
        </div>
      </section>

      {/* Single Top 100 Leaderboard */}
      <section className="mt-10" aria-labelledby="ranking-geral-heading">
        <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="ranking-geral-heading"
              className="font-serif-display text-2xl font-bold text-[var(--text-heading)]"
            >
              {t.rankingView.tableTitle}
            </h2>
          </div>

          <div className="relative">
            <label htmlFor="ranking-search-input" className="sr-only">
              {t.rankingView.searchPlaceholder}
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              id="ranking-search-input"
              type="search"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={t.rankingView.searchPlaceholder}
              className="w-60 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 text-xs text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
            />
          </div>
        </div>

        {filteredLeaderboard.length === 0 ? (
          <p className="rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] py-10 text-center text-sm text-[var(--text-muted)]">
            {t.rankingView.emptySearch(filterQuery)}
          </p>
        ) : (
          <RankingTable entries={filteredLeaderboard} lang={lang} />
        )}
      </section>
    </div>
  );
};
