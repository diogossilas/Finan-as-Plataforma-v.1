import React from 'react';
import { MapPin, Shield } from 'lucide-react';
import { Language, UserProfile } from '../../types/academy';
import { PATENTES, PatenteInfo } from '../../utils/academy';
import { translatePatente, UI_TEXT } from '../../i18n/translations';
import { UserAvatarImage } from '../shared';

interface ProfileBannerProps {
  profile: UserProfile;
  patente: PatenteInfo;
  bannerImage: string;
  completedLessonsCount: number;
  totalLessonsCount: number;
  completedModulesCount: number;
  completedCoursesCount: number;
  commentsCount: number;
  totalXp: number;
  userRank?: number;
  headingTag?: 'h1' | 'h2';
  className?: string;
  lang: Language;
}

export const ProfileBanner: React.FC<ProfileBannerProps> = ({
  profile,
  patente,
  bannerImage,
  completedLessonsCount,
  totalLessonsCount,
  completedModulesCount,
  completedCoursesCount,
  commentsCount,
  totalXp,
  userRank,
  headingTag = 'h1',
  className = '',
  lang,
}) => {
  const Heading = headingTag;
  const t = UI_TEXT[lang];
  const patenteDisplay = translatePatente(patente.name, lang);
  const nextPatenteDisplay = patente.nextName
    ? translatePatente(patente.nextName, lang)
    : null;
  const finalPatenteDisplay = translatePatente(PATENTES[PATENTES.length - 1].name, lang);
  const overallProgressPct = Math.min(
    100,
    Math.round((totalXp / PATENTES[PATENTES.length - 1].minXp) * 100)
  );
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] ${className}`}
    >
      {/* Background artwork with adaptive Light/Dark scrim */}
      <img
        src={bannerImage}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.04] object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, var(--hero-scrim-from) 0%, var(--hero-scrim-via) 55%, var(--hero-scrim-to) 100%)',
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-6 p-6 pb-11 sm:p-8 sm:pb-12">
        {/* Top Kicker */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold tracking-wide text-[var(--accent-gold-text)]">
            {t.carousel.overviewTag}
          </span>
          {typeof userRank === 'number' && (
            <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-muted)]">
              #{userRank}
            </span>
          )}
        </div>

        {/* Two-column layout matching Screenshot 1 */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Column: Avatar + Identity + Bio + Bottom Stats */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-[3px] border-[var(--accent-gold)] bg-[var(--bg-elevated)] shadow-md sm:h-28 sm:w-28">
                <UserAvatarImage name={profile.name} />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <Heading className="font-serif-display text-2xl font-bold text-[var(--text-heading)] sm:text-3xl">
                    {profile.name}
                  </Heading>
                  <span className="text-sm text-[var(--text-muted)]">{profile.handle}</span>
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
                    {profile.location}
                  </span>
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-body)] sm:text-[15px]">
              {profile.bio}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border-soft)] pt-4 font-mono text-xs tabular-nums text-[var(--text-muted)]">
              <span>
                <strong className="text-[var(--text-ink)]">{completedLessonsCount}</strong>{' '}
                <span className="font-sans">{t.carousel.lessons}</span>
              </span>
              <span>
                <strong className="text-[var(--text-ink)]">{completedModulesCount}</strong>{' '}
                <span className="font-sans">{t.carousel.modules}</span>
              </span>
              <span>
                <strong className="text-[var(--accent-olive)]">{completedCoursesCount}</strong>{' '}
                <span className="font-sans">{t.carousel.courses}</span>
              </span>
              <span>
                <strong className="text-[var(--text-ink)]">{commentsCount}</strong>{' '}
                <span className="font-sans">{t.carousel.comments}</span>
              </span>
              <span>
                <strong className="text-[var(--accent-gold-text)]">
                  {totalXp.toLocaleString(locale)}
                </strong>{' '}
                <span>{t.carousel.xp}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Patente & XP Progress Card */}
          <div className="rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)]/90 p-5 backdrop-blur-sm lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {t.carousel.patenteOf(patente.level, patente.totalLevels)}
                </p>
                <p className="mt-0.5 font-serif-display text-xl font-bold text-[var(--text-heading)]">
                  {patenteDisplay}
                </p>
              </div>
              <div className="text-right font-mono tabular-nums">
                <p className="text-lg font-bold text-[var(--accent-gold-text)]">
                  {totalXp.toLocaleString(locale)} XP
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {completedLessonsCount}/{totalLessonsCount} {t.carousel.lessons}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-body)]">
                    {nextPatenteDisplay
                      ? `${t.carousel.nextLabel} ${nextPatenteDisplay}`
                      : t.carousel.maxPatente}
                  </span>
                  <span className="font-mono tabular-nums text-[var(--accent-gold-text)]">
                    {patente.progressToNextPct}%
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-[5px] bg-[var(--bg-deep)]">
                  <div
                    className="h-full bg-[var(--accent-gold)] transition-all duration-300"
                    style={{ width: `${patente.progressToNextPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-body)]">
                    {t.carousel.baseToFinal(finalPatenteDisplay)}
                  </span>
                  <span className="font-mono tabular-nums text-[var(--text-muted)]">
                    {overallProgressPct}%
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-[5px] bg-[var(--bg-deep)]">
                  <div
                    className="h-full bg-[var(--accent-olive)] transition-all duration-300"
                    style={{ width: `${overallProgressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
