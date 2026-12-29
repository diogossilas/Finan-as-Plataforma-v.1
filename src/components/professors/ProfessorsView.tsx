import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, ExternalLink, PlayCircle } from 'lucide-react';
import { Course, Language, LessonTheme, Professor } from '../../types/academy';
import { THEME_ORDER } from '../../data';
import { getPlaylistsForSpeaker } from '../../utils/academy';
import { getThemeLabel, UI_TEXT } from '../../i18n/translations';
import { ProfessorAvatar } from '../shared';

interface ProfessorsViewProps {
  professors: Professor[];
  courses: Course[];
  highlightedProfessorId: string | null;
  onBackHome: () => void;
  onOpenLesson: (courseId: string, lessonId: string) => void;
  lang: Language;
}

export const ProfessorsView: React.FC<ProfessorsViewProps> = ({
  professors,
  courses,
  highlightedProfessorId,
  onBackHome,
  onOpenLesson,
  lang,
}) => {
  const [roleFilter, setRoleFilter] = useState<'all' | 'professor' | 'convidado'>('all');
  const [themeFilter, setThemeFilter] = useState<LessonTheme | 'all'>('all');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState('');
  const t = UI_TEXT[lang];

  const filtered = professors.filter((p) => {
    if (roleFilter !== 'all' && p.featuredRole !== roleFilter) return false;
    const groups = getPlaylistsForSpeaker(courses, p.id, themeFilter);
    if (themeFilter !== 'all' && groups.length === 0) return false;
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    const matchesProf =
      p.name.toLowerCase().includes(q) ||
      p.institution.toLowerCase().includes(q) ||
      p.specialty.toLowerCase().includes(q);
    if (matchesProf) return true;
    return groups.some((g) =>
      g.items.some(({ lesson }) => lesson.title.toLowerCase().includes(q))
    );
  });

  const toggleGroup = (key: string, currentlyOpen: boolean) => {
    setExpandedGroups((prev) => ({ ...prev, [key]: !currentlyOpen }));
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] text-sm font-medium text-[var(--text-body)] transition-colors hover:text-[var(--text-heading)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t.professorsView.back}</span>
      </button>

      <div className="mt-5 border-b border-[var(--border-main)] pb-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-serif-display text-3xl font-bold text-[var(--text-heading)] sm:text-4xl">
              {t.professorsView.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-body)]">
              {t.professorsView.subtitle(professors.length)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-elevated)] p-1">
              {[
                { id: 'all', label: t.professorsView.allTab(professors.length) },
                { id: 'professor', label: t.professorsView.profTab },
                { id: 'convidado', label: t.professorsView.guestTab },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRoleFilter(tab.id as 'all' | 'professor' | 'convidado')}
                  className={`cursor-pointer rounded-[5px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    roleFilter === tab.id
                      ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                      : 'text-[var(--text-body)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <label htmlFor="prof-filter-input" className="sr-only">
              {t.professorsView.filterPlaceholder}
            </label>
            <input
              id="prof-filter-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.professorsView.filterPlaceholder}
              className="w-56 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
            />
          </div>
        </div>

        {/* Thematic Playlist Filter Row */}
        <div
          role="tablist"
          aria-label={t.professorsView.allThemesTab}
          className="mt-5 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={themeFilter === 'all'}
            onClick={() => setThemeFilter('all')}
            className={`cursor-pointer rounded-[5px] border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
              themeFilter === 'all'
                ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#0E110F]'
                : 'border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-[var(--accent-gold)] hover:text-[var(--text-heading)]'
            }`}
          >
            {t.professorsView.allThemesTab}
          </button>
          {THEME_ORDER.map((theme) => (
            <button
              key={theme}
              type="button"
              role="tab"
              aria-selected={themeFilter === theme}
              onClick={() => setThemeFilter(theme)}
              className={`cursor-pointer rounded-[5px] border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                themeFilter === theme
                  ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#0E110F]'
                  : 'border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-[var(--accent-gold)] hover:text-[var(--text-heading)]'
              }`}
            >
              {getThemeLabel(theme, lang, true)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-[var(--text-muted)]">
          {t.professorsView.empty}
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prof) => {
            const playlistGroups = getPlaylistsForSpeaker(courses, prof.id, themeFilter);
            const totalLessons = playlistGroups.reduce((acc, g) => acc + g.items.length, 0);
            const isHighlighted = highlightedProfessorId === prof.id;

            return (
              <article
                key={prof.id}
                className={`flex flex-col justify-between rounded-[5px] border bg-[var(--bg-surface)] p-6 transition-colors ${
                  isHighlighted
                    ? 'border-[var(--accent-crimson)] ring-1 ring-[var(--accent-crimson)]'
                    : 'border-[var(--border-main)] hover:border-[var(--accent-gold)]'
                }`}
              >
                <div>
                  <div className="flex items-center gap-4">
                    <ProfessorAvatar professor={prof} size="lg" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif-display text-lg font-bold text-[var(--text-heading)]">
                        {prof.name}
                      </h3>
                      <p className="text-xs font-semibold text-[var(--accent-crimson)]">
                        {prof.featuredRole === 'convidado'
                          ? t.professorsView.guestLabel
                          : prof.institution}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">{prof.shortRole}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-semibold text-[var(--text-ink)]">
                    {prof.specialty}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-body)]">
                    {prof.bio}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border-soft)] pt-4">
                  <p className="font-mono text-[11px] font-semibold tabular-nums text-[var(--accent-gold-text)]">
                    {t.professorsView.playlistsLabel(playlistGroups.length, totalLessons)}
                  </p>

                  <div className="mt-3 space-y-2">
                    {playlistGroups.map((group, idx) => {
                      const groupKey = `${prof.id}-${group.theme}`;
                      const defaultOpen =
                        themeFilter !== 'all' || isHighlighted || idx === 0;
                      const isOpen =
                        expandedGroups[groupKey] !== undefined
                          ? expandedGroups[groupKey]
                          : defaultOpen;

                      return (
                        <div
                          key={group.theme}
                          className="rounded-[5px] border border-[var(--border-soft)] bg-[var(--bg-page)]"
                        >
                          <button
                            type="button"
                            onClick={() => toggleGroup(groupKey, isOpen)}
                            aria-expanded={isOpen}
                            className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                          >
                            <span className="truncate text-xs font-bold text-[var(--text-heading)]">
                              {getThemeLabel(group.theme, lang)}
                            </span>
                            <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                              <span>{group.items.length}</span>
                              {isOpen ? (
                                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </span>
                          </button>

                          {isOpen && (
                            <ul className="space-y-1.5 border-t border-[var(--border-soft)] px-3 py-2.5">
                              {group.items.map(({ course, lesson, roleInLesson }) => (
                                <li
                                  key={lesson.id}
                                  className="flex items-center justify-between gap-2"
                                >
                                  <button
                                    type="button"
                                    onClick={() => onOpenLesson(course.id, lesson.id)}
                                    className="group flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-[5px] text-left text-xs text-[var(--text-ink)] hover:text-[var(--accent-gold-text)]"
                                  >
                                    <PlayCircle
                                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson)]"
                                      aria-hidden="true"
                                    />
                                    <span className="truncate font-medium">
                                      {lesson.code} {lesson.title}
                                      {roleInLesson === 'convidado'
                                        ? t.professorsView.guestSuffix
                                        : ''}
                                    </span>
                                  </button>
                                  <a
                                    href={lesson.youtubeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`YouTube: ${prof.name}`}
                                    className="shrink-0 rounded-[5px] text-[var(--text-muted)] hover:text-[var(--accent-gold-text)]"
                                  >
                                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
