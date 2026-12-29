import React from 'react';
import { AppView, Language } from '../../types/academy';
import { UI_TEXT } from '../../i18n/translations';
import { BrandLogo } from '../shared';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onScrollToSection: (sectionId: string) => void;
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onScrollToSection, lang }) => {
  const t = UI_TEXT[lang];

  const goHomeSection = (id: string) => {
    onNavigate('home');
    setTimeout(() => onScrollToSection(id), 50);
  };

  const goPage = (view: AppView) => {
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-[var(--border-main)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <BrandLogo className="h-9 w-9 shrink-0" />
              <span className="font-serif-display text-base font-bold text-[var(--text-heading)]">
                {t.brandFull}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-body)]">
              {t.footer.desc}
            </p>
          </div>

          <div>
            <h3 className="font-serif-display text-sm font-bold text-[var(--text-heading)]">
              {t.footer.navTitle}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-[var(--text-body)]">
              <button
                type="button"
                onClick={() => goPage('home')}
                className="cursor-pointer rounded-[5px] text-left hover:text-[var(--accent-crimson)]"
              >
                {t.nav.home}
              </button>
              <button
                type="button"
                onClick={() => goHomeSection('cursos')}
                className="cursor-pointer rounded-[5px] text-left hover:text-[var(--accent-crimson)]"
              >
                {t.nav.courses}
              </button>
              <button
                type="button"
                onClick={() => goPage('professors')}
                className="cursor-pointer rounded-[5px] text-left hover:text-[var(--accent-crimson)]"
              >
                {t.nav.professors}
              </button>
              <button
                type="button"
                onClick={() => goHomeSection('sobre')}
                className="cursor-pointer rounded-[5px] text-left hover:text-[var(--accent-crimson)]"
              >
                {t.footer.aboutLink}
              </button>
              <button
                type="button"
                onClick={() => goPage('ranking')}
                className="cursor-pointer rounded-[5px] text-left hover:text-[var(--accent-crimson)]"
              >
                {t.nav.ranking}
              </button>
              <button
                type="button"
                onClick={() => goPage('profile')}
                className="cursor-pointer rounded-[5px] text-left hover:text-[var(--accent-crimson)]"
              >
                {t.nav.profile}
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-serif-display text-sm font-bold text-[var(--text-heading)]">
              {t.footer.aboutTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)]">
              {t.footer.aboutDesc}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-main)] pt-6 text-xs text-[var(--text-muted)]">
          <span>{t.footer.copyright}</span>
          <span className="font-medium text-[var(--text-heading)]">@diogossilas</span>
        </div>
      </div>
    </footer>
  );
};
