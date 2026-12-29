import React from 'react';
import { Language } from '../../types/academy';
import { UI_TEXT } from '../../i18n/translations';

interface AboutSectionProps {
  coursesCount: number;
  modulesCount: number;
  lessonsCount: number;
  professorsCount: number;
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  coursesCount,
  modulesCount,
  lessonsCount,
  professorsCount,
  lang,
}) => {
  const t = UI_TEXT[lang];

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="mx-auto max-w-[1280px] px-4 pt-20 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)]">
        <div className="grid grid-cols-2 divide-y divide-[var(--border-main)] border-b border-[var(--border-main)] bg-[var(--bg-elevated)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-4">
            <span className="block font-mono text-2xl font-bold tabular-nums text-[var(--text-heading)]">
              {coursesCount}
            </span>
            <span className="text-xs font-medium text-[var(--text-body)]">
              {t.aboutSection.statCourses}
            </span>
          </div>
          <div className="px-6 py-4">
            <span className="block font-mono text-2xl font-bold tabular-nums text-[var(--accent-crimson)]">
              {modulesCount}
            </span>
            <span className="text-xs font-medium text-[var(--text-body)]">
              {t.aboutSection.statModules}
            </span>
          </div>
          <div className="px-6 py-4">
            <span className="block font-mono text-2xl font-bold tabular-nums text-[var(--text-heading)]">
              {lessonsCount}
            </span>
            <span className="text-xs font-medium text-[var(--text-body)]">
              {t.aboutSection.statLessons}
            </span>
          </div>
          <div className="px-6 py-4">
            <span className="block font-mono text-2xl font-bold tabular-nums text-[var(--accent-olive)]">
              {professorsCount}
            </span>
            <span className="text-xs font-medium text-[var(--text-body)]">
              {t.aboutSection.statProfessors}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2
              id="sobre-heading"
              className="font-serif-display text-2xl font-bold text-[var(--text-heading)] sm:text-3xl text-balance"
            >
              {t.aboutSection.heading}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-[var(--text-body)] first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-serif-display first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[var(--accent-gold)]">
              {t.aboutSection.p1}
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-[var(--text-body)]">
              {t.aboutSection.p2}
            </p>
          </div>

          <div className="border-t border-[var(--border-soft)] pt-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            <h3 className="font-serif-display text-xl font-bold text-[var(--text-heading)]">
              {t.aboutSection.howTitle}
            </h3>
            <ol className="mt-5 divide-y divide-[var(--border-soft)] text-sm leading-relaxed text-[var(--text-body)]">
              {t.aboutSection.steps.map((step, idx) => (
                <li key={idx} className="py-3.5 first:pt-0 last:pb-0">
                  <span className="font-mono text-xs font-bold text-[var(--accent-crimson)]">
                    0{idx + 1}.
                  </span>{' '}
                  <strong className="text-[var(--text-ink)]">{step.title}</strong> {step.body}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
