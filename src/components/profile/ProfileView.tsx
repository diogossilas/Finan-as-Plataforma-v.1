import React, { useState } from 'react';
import { ArrowLeft, Award, Check, MapPin, Shield } from 'lucide-react';
import { Course, Language, UserProfile } from '../../types/academy';
import {
  calculateXP,
  getAllLessons,
  getCompletedCoursesCount,
  getCourseStats,
  getPatenteInfo,
  getTotalCompletedHours,
  PATENTES,
  XP_RULES,
} from '../../utils/academy';
import { translatePatente, UI_TEXT } from '../../i18n/translations';
import { UserAvatarImage } from '../shared';

interface ProfileViewProps {
  profile: UserProfile;
  courses: Course[];
  completedIds: string[];
  commentsCount: number;
  onSaveProfile: (next: UserProfile) => void;
  onOpenCourse: (courseId: string) => void;
  onBackHome: () => void;
  lang: Language;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  courses,
  completedIds,
  commentsCount,
  onSaveProfile,
  onOpenCourse,
  onBackHome,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ranks' | 'edit'>('overview');
  const [name, setName] = useState(profile.name);
  const [handle, setHandle] = useState(profile.handle);
  const [location, setLocation] = useState(profile.location);
  const [bio, setBio] = useState(profile.bio);
  const [savedNotice, setSavedNotice] = useState(false);

  const t = UI_TEXT[lang];
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';

  const totalLessons = getAllLessons(courses).length;
  const completedLessonsCount = completedIds.length;
  const completedCoursesCount = getCompletedCoursesCount(courses, completedIds);
  const totalXp = calculateXP(courses, completedIds, commentsCount);
  const totalHours = getTotalCompletedHours(courses, completedIds);
  const patente = getPatenteInfo(totalXp);
  const patenteDisplay = translatePatente(patente.name, lang);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSaveProfile({
      name: name.trim(),
      handle: handle.trim() || '@estudante',
      location: location.trim() || 'Brasil',
      bio: bio.trim(),
      avatarColor: profile.avatarColor || '#0E7490',
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Profile Card with full-bleed background artwork covering 100% of the card */}
      <div className="relative overflow-hidden rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)]">
        {/* Background artwork spanning 100% of the profile header */}
        <img
          src={courses[1]?.coverImage || courses[0]?.coverImage}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, var(--profile-cover-from) 0%, var(--profile-cover-via) 52%, var(--profile-cover-to) 100%)',
          }}
        />

        <div className="relative z-10 flex flex-col justify-between p-6 sm:p-8">
          {/* Top row: Back button */}
          <div className="flex items-start justify-between">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)]/90 px-3 py-1.5 text-xs font-semibold text-[var(--text-ink)] backdrop-blur-sm transition-colors hover:border-[var(--accent-gold)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.profileView.back}</span>
            </button>
          </div>

          {/* Main Identity Row: Photo + Name + Edit Button */}
          <div className="mt-16 flex flex-wrap items-end justify-between gap-4 sm:mt-20">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-[var(--bg-surface)] ring-2 ring-[var(--accent-gold)] bg-[var(--bg-elevated)] shadow-md sm:h-28 sm:w-28">
              <UserAvatarImage name={name} />
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('edit')}
              className="cursor-pointer rounded-[5px] bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-text)] shadow-sm transition-colors hover:bg-[var(--btn-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
            >
              {t.profileView.editBtn}
            </button>
          </div>

          <div className="mt-4">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="font-serif-display text-2xl font-bold text-[var(--text-heading)] sm:text-3xl">
                {name}
              </h1>
              <span className="text-sm text-[var(--text-muted)]">{handle}</span>
            </div>

            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-body)]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-gold-text)]">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                {patenteDisplay} · {t.carousel.levelPrefix} {patente.level}
              </span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">
                ·
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-crimson)]" aria-hidden="true" />
                {location}
              </span>
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-body)]">{bio}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-main)]/70 pt-4 font-mono text-xs tabular-nums text-[var(--text-muted)]">
              <span>
                <strong className="text-[var(--text-ink)]">{completedLessonsCount}</strong>{' '}
                <span className="font-sans">{t.profileView.stats.lessons}</span>
              </span>
              <span>
                <strong className="text-[var(--accent-olive)]">{completedCoursesCount}</strong>{' '}
                <span className="font-sans">{t.profileView.stats.courses}</span>
              </span>
              <span>
                <strong className="text-[var(--text-ink)]">{commentsCount}</strong>{' '}
                <span className="font-sans">{t.profileView.stats.comments}</span>
              </span>
              <span>
                <strong className="text-[var(--accent-gold-text)]">
                  {totalXp.toLocaleString(locale)}
                </strong>{' '}
                <span className="font-sans">{t.profileView.stats.xp}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation Bar matching Screenshot 2 */}
      <div className="mt-6 flex items-center gap-6 border-b border-[var(--border-main)]">
        {[
          { id: 'overview', label: t.profileView.tabs.overview },
          { id: 'ranks', label: t.profileView.tabs.ranks },
          { id: 'edit', label: t.profileView.tabs.edit },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as 'overview' | 'ranks' | 'edit')}
              className={`relative cursor-pointer rounded-[5px] py-3 text-sm font-medium transition-colors ${
                active
                  ? 'font-semibold text-[var(--text-heading)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
              }`}
            >
              {tab.label}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[var(--accent-gold)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview — Course Progress */}
      {activeTab === 'overview' && (
        <section className="mt-6 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-soft)] pb-4">
            <div>
              <h2 className="font-serif-display text-xl font-bold text-[var(--text-heading)]">
                {t.profileView.overviewTitle}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {t.profileView.overviewSub}
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[var(--accent-olive)]">
              {t.profileView.completedSummary(completedCoursesCount, courses.length)}
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {courses.map((course) => {
              const stats = getCourseStats(course, completedIds);
              return (
                <article
                  key={course.id}
                  className="flex items-center gap-4 border-b border-[var(--border-soft)] pb-4 last:border-b-0 last:pb-0"
                >
                  <button
                    type="button"
                    onClick={() => onOpenCourse(course.id)}
                    aria-label={course.title}
                    className="h-20 w-28 shrink-0 cursor-pointer overflow-hidden rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-elevated)] sm:h-[84px] sm:w-[112px]"
                  >
                    <img
                      src={course.coverImage}
                      alt={course.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full scale-[1.02] object-cover transition-transform duration-300 hover:scale-[1.06]"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif-display text-base font-bold leading-snug text-[var(--text-ink)]">
                          {course.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                          {stats.completedLessons}/{stats.totalLessons} {t.carousel.lessons} ·{' '}
                          {stats.formattedDuration}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenCourse(course.id)}
                        className="shrink-0 cursor-pointer rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-semibold text-[var(--text-heading)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-elevated)]"
                      >
                        {stats.completedLessons > 0
                          ? t.profileView.continueBtn
                          : t.profileView.startBtn}
                      </button>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between font-mono text-xs tabular-nums">
                        <span className="font-sans text-[var(--text-muted)]">
                          {t.profileView.completionLabel}
                        </span>
                        <span
                          className={`font-semibold ${
                            stats.progressPct === 100
                              ? 'text-[var(--accent-olive)]'
                              : 'text-[var(--text-heading)]'
                          }`}
                        >
                          {stats.progressPct}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-[5px] bg-[var(--bg-deep)]">
                        <div
                          className={`h-full transition-all duration-300 ${
                            stats.progressPct === 100
                              ? 'bg-[var(--accent-olive)]'
                              : 'bg-[var(--accent-gold)]'
                          }`}
                          style={{ width: `${stats.progressPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Tab 2: Ranks / Patentes */}
      {activeTab === 'ranks' && (
        <section className="mt-6 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] p-6">
          <div className="border-b border-[var(--border-soft)] pb-4">
            <h2 className="font-serif-display text-xl font-bold text-[var(--text-heading)]">
              {t.profileView.ranksTitle}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">{t.profileView.ranksSub}</p>

            <div className="mt-4 rounded-[5px] border border-[var(--border-soft)] bg-[var(--bg-page)] p-3.5">
              <p className="text-[11px] font-semibold text-[var(--text-heading)]">
                {t.profileView.xpRulesTitle}
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-3 font-mono text-xs tabular-nums sm:grid-cols-4">
                <div>
                  <span className="block font-sans text-[11px] text-[var(--text-muted)]">
                    {t.rankingView.cols.lessons}
                  </span>
                  <span className="mt-0.5 block font-semibold text-[var(--text-ink)]">
                    +{XP_RULES.lesson} XP
                  </span>
                </div>
                <div>
                  <span className="block font-sans text-[11px] text-[var(--text-muted)]">
                    {t.rankingView.cols.modules}
                  </span>
                  <span className="mt-0.5 block font-semibold text-[var(--text-ink)]">
                    +{XP_RULES.module} XP
                  </span>
                </div>
                <div>
                  <span className="block font-sans text-[11px] text-[var(--text-muted)]">
                    {t.rankingView.cols.courses}
                  </span>
                  <span className="mt-0.5 block font-semibold text-[var(--accent-olive)]">
                    +{XP_RULES.course} XP
                  </span>
                </div>
                <div>
                  <span className="block font-sans text-[11px] text-[var(--text-muted)]">
                    {t.rankingView.cols.comments}
                  </span>
                  <span className="mt-0.5 block font-semibold text-[var(--text-ink)]">
                    +{XP_RULES.comment} XP
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PATENTES.map((rankItem, index) => {
              const unlocked = totalXp >= rankItem.minXp;
              const isCurrent = patente.name === rankItem.name;
              return (
                <div
                  key={rankItem.name}
                  className={`rounded-[5px] border p-4 ${
                    isCurrent
                      ? 'border-[var(--accent-gold)] bg-[var(--bg-highlight)]'
                      : unlocked
                      ? 'border-[var(--border-main)] bg-[var(--bg-elevated)]'
                      : 'border-[var(--border-soft)] bg-[var(--bg-page)] opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      {t.carousel.levelPrefix} {index + 1}
                    </span>
                    <Award
                      className={`h-4 w-4 ${
                        isCurrent || unlocked
                          ? 'text-[var(--accent-gold-text)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-1.5 font-serif-display text-lg font-bold text-[var(--text-heading)]">
                    {translatePatente(rankItem.name, lang)}
                  </h3>
                  <p className="mt-1 font-mono text-xs tabular-nums text-[var(--text-body)]">
                    {t.profileView.xpFrom(rankItem.minXp)}
                  </p>
                  {isCurrent ? (
                    <p className="mt-2 text-xs font-semibold text-[var(--accent-gold-text)]">
                      {t.profileView.currentLabel}
                    </p>
                  ) : unlocked ? (
                    <p className="mt-2 text-xs font-semibold text-[var(--accent-olive)]">
                      {t.profileView.unlockedLabel}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Tab 3: Edit Details */}
      {activeTab === 'edit' && (
        <section className="mt-6 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-serif-display text-xl font-bold text-[var(--text-heading)]">
            {t.profileView.editTitle}
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">{t.profileView.editSub}</p>

          <form onSubmit={handleSubmit} className="mt-5 max-w-2xl space-y-4">
            <div>
              <label
                htmlFor="profile-name"
                className="block text-xs font-semibold text-[var(--text-body)]"
              >
                {t.profileView.fieldName}
              </label>
              <input
                id="profile-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-ink)] focus:border-[var(--accent-gold)] focus:bg-[var(--bg-surface)] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="profile-handle"
                  className="block text-xs font-semibold text-[var(--text-body)]"
                >
                  {t.profileView.fieldHandle}
                </label>
                <input
                  id="profile-handle"
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  className="mt-1.5 w-full rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-ink)] focus:border-[var(--accent-gold)] focus:bg-[var(--bg-surface)] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="profile-location"
                  className="block text-xs font-semibold text-[var(--text-body)]"
                >
                  {t.profileView.fieldLocation}
                </label>
                <input
                  id="profile-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1.5 w-full rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-ink)] focus:border-[var(--accent-gold)] focus:bg-[var(--bg-surface)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="profile-bio"
                className="block text-xs font-semibold text-[var(--text-body)]"
              >
                {t.profileView.fieldBio}
              </label>
              <textarea
                id="profile-bio"
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="mt-1.5 w-full rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] px-3 py-2 text-sm leading-relaxed text-[var(--text-ink)] focus:border-[var(--accent-gold)] focus:bg-[var(--bg-surface)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {savedNotice ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-olive)]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {t.profileView.savedNotice}
                </span>
              ) : (
                <span className="text-xs text-[var(--text-muted)]">
                  {completedLessonsCount}/{totalLessons} {t.carousel.lessons} ·{' '}
                  {totalHours.toFixed(1).replace('.', lang === 'en' ? '.' : ',')}h
                </span>
              )}
              <button
                type="submit"
                className="cursor-pointer rounded-[5px] bg-[var(--btn-primary-bg)] px-5 py-2 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
              >
                {t.profileView.saveBtn}
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
};
