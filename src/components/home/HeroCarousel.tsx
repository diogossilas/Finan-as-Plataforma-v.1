import React, { useState, useEffect } from 'react';
import { Course, Language, UserProfile } from '../../types/academy';
import { PatenteInfo } from '../../utils/academy';
import { translateLevel, UI_TEXT } from '../../i18n/translations';
import { ProfileBanner } from './ProfileBanner';

interface HeroCarouselProps {
  profile: UserProfile;
  patente: PatenteInfo;
  courses: Course[];
  completedLessonsCount: number;
  totalLessonsCount: number;
  completedModulesCount: number;
  completedCoursesCount: number;
  commentsCount: number;
  totalXp: number;
  userRank: number;
  lang: Language;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  profile,
  patente,
  courses,
  completedLessonsCount,
  totalLessonsCount,
  completedModulesCount,
  completedCoursesCount,
  commentsCount,
  totalXp,
  userRank,
  lang,
}) => {
  const totalSlides = 1 + courses.length;
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const t = UI_TEXT[lang];

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, totalSlides]);

  const activeCourse = activeSlide > 0 ? courses[activeSlide - 1] : null;

  return (
    <section
      aria-label={t.carousel.overviewTag}
      className="mx-auto max-w-[1280px] px-4 pt-6 sm:px-6 lg:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-[5px]">
        {activeSlide === 0 ? (
          <ProfileBanner
            profile={profile}
            patente={patente}
            bannerImage={courses[1]?.coverImage || courses[0]?.coverImage}
            completedLessonsCount={completedLessonsCount}
            totalLessonsCount={totalLessonsCount}
            completedModulesCount={completedModulesCount}
            completedCoursesCount={completedCoursesCount}
            commentsCount={commentsCount}
            totalXp={totalXp}
            userRank={userRank}
            headingTag="h1"
            className="min-h-[360px] sm:min-h-[380px]"
            lang={lang}
          />
        ) : activeCourse ? (
          <div className="relative flex min-h-[360px] w-full flex-col justify-end overflow-hidden rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-elevated)] sm:min-h-[380px]">
            <img
              src={activeCourse.coverImage}
              alt={activeCourse.title}
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, var(--slide-scrim-from) 0%, var(--slide-scrim-via) 55%, transparent 100%)',
              }}
            />

            <div className="relative z-10 max-w-2xl p-6 pb-11 sm:p-8 sm:pb-12">
              <p className="text-xs font-semibold text-[var(--accent-crimson)]">
                {translateLevel(activeCourse.level, lang)} · {activeCourse.modules.length}{' '}
                {t.carousel.modules}
              </p>
              <h2 className="mt-1.5 font-serif-display text-2xl font-bold leading-tight text-[var(--text-heading)] sm:text-4xl text-balance">
                {activeCourse.title}
              </h2>
            </div>
          </div>
        ) : null}

        {/* Slide indicators bottom-right inside banner without dark container box */}
        <div
          aria-label={t.carousel.slidesLabel}
          className="absolute bottom-4 right-5 z-20 flex items-center gap-1.5"
        >
          <button
            type="button"
            onClick={() => setActiveSlide(0)}
            aria-label={t.carousel.slideProfile}
            className={`h-1.5 cursor-pointer rounded-[5px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] ${
              activeSlide === 0
                ? 'w-7 bg-[var(--accent-gold)]'
                : 'w-3 bg-[var(--carousel-dot-inactive)] hover:bg-[var(--carousel-dot-inactive-hover)]'
            }`}
          />
          {courses.map((course, idx) => {
            const slideIndex = idx + 1;
            const isCurrent = activeSlide === slideIndex;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setActiveSlide(slideIndex)}
                aria-label={`Slide ${slideIndex + 1}: ${course.shortTitle}`}
                className={`h-1.5 cursor-pointer rounded-[5px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] ${
                  isCurrent
                    ? 'w-7 bg-[var(--accent-gold)]'
                    : 'w-3 bg-[var(--carousel-dot-inactive)] hover:bg-[var(--carousel-dot-inactive-hover)]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
