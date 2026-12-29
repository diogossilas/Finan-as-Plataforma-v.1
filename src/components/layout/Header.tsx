import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Menu,
  X,
  BookOpen,
  PlayCircle,
  User,
  Sun,
  Moon,
  Globe,
} from 'lucide-react';
import {
  AppView,
  Course,
  Language,
  Professor,
  ThemeMode,
  UserProfile,
} from '../../types/academy';
import { searchCatalog, SearchResultItem } from '../../utils/academy';
import { UI_TEXT } from '../../i18n/translations';
import {
  BRAND_LOGO_SRC,
  BrandLogo,
  USER_PROFILE_PHOTO,
  UserAvatarImage,
} from '../shared';

export { BRAND_LOGO_SRC, BrandLogo, USER_PROFILE_PHOTO, UserAvatarImage };

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onScrollToSection: (sectionId: string) => void;
  onSelectCourse: (courseId: string, lessonId?: string) => void;
  onSelectProfessor: (professorId: string) => void;
  profile: UserProfile;
  courses: Course[];
  professors: Professor[];
  theme: ThemeMode;
  onToggleTheme: () => void;
  lang: Language;
  onToggleLang: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onNavigate,
  onScrollToSection,
  onSelectCourse,
  onSelectProfessor,
  profile,
  courses,
  professors,
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
}) => {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const t = UI_TEXT[lang];
  const results = searchCatalog(courses, professors, query);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (item: 'home' | 'cursos' | 'professors' | 'ranking' | 'profile') => {
    setMobileMenuOpen(false);
    if (item === 'home') {
      onNavigate('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (item === 'cursos') {
      onNavigate('home');
      setTimeout(() => onScrollToSection('cursos'), 50);
      return;
    }
    onNavigate(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResultClick = (item: SearchResultItem) => {
    setQuery('');
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (item.type === 'professor' && item.professorId) {
      onSelectProfessor(item.professorId);
      return;
    }
    if (item.courseId) {
      onSelectCourse(item.courseId, item.lessonId);
    }
  };

  const navItems: Array<{
    key: 'home' | 'cursos' | 'professors' | 'ranking' | 'profile';
    label: string;
    isActive: boolean;
  }> = [
    { key: 'home', label: t.nav.home, isActive: activeView === 'home' },
    { key: 'cursos', label: t.nav.courses, isActive: activeView === 'classroom' },
    { key: 'professors', label: t.nav.professors, isActive: activeView === 'professors' },
    { key: 'ranking', label: t.nav.ranking, isActive: activeView === 'ranking' },
    { key: 'profile', label: t.nav.profile, isActive: activeView === 'profile' },
  ];

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-[var(--border-main)] bg-[var(--bg-surface-95)] backdrop-blur-md">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 lg:flex lg:justify-between lg:gap-6 lg:px-8">
        {/* Left on mobile/tablet: Hamburger button */}
        <div className="flex items-center justify-self-start lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] text-[var(--text-heading)] sm:h-10 sm:w-10"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Brand DS Logo + Wordmark (centered on mobile/tablet, left on desktop) */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          aria-label={t.nav.home}
          className="flex shrink-0 cursor-pointer items-center justify-self-center gap-2 whitespace-nowrap rounded-[5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] sm:gap-2.5 lg:justify-self-auto"
        >
          <BrandLogo className="h-8 w-8 shrink-0 sm:h-9 sm:w-9 lg:h-10 lg:w-10" />
          <span className="font-serif-display shrink-0 text-base font-bold tracking-tight whitespace-nowrap text-[var(--text-heading)] sm:text-lg">
            Diogo Silas
          </span>
        </button>

        {/* Desktop Primary Navigation (>= 1024px) */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleNavClick(item.key)}
              className={`relative shrink-0 cursor-pointer rounded-[5px] py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] ${
                item.isActive
                  ? 'font-semibold text-[var(--text-heading)]'
                  : 'text-[var(--text-body)] hover:text-[var(--accent-crimson)]'
              }`}
            >
              {item.label}
              {item.isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[var(--accent-gold)]"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Right Zone: Globe (Language) + Moon/Sun (Theme) + Search (desktop) + Profile Avatar */}
        <div className="flex shrink-0 items-center justify-self-end gap-1.5 sm:gap-2 lg:gap-2.5 lg:justify-self-auto">
          {/* Language Toggle (Globe: PT / EN) */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.langSwitchLabel}
            title={t.langSwitchLabel}
            className="hidden h-9 cursor-pointer items-center gap-1.5 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] px-2 text-xs font-semibold text-[var(--text-heading)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] sm:inline-flex sm:px-2.5"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
            <span>{t.langButton}</span>
          </button>

          {/* Theme Toggle (Moon / Sun) */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark}
            title={theme === 'dark' ? t.themeToLight : t.themeToDark}
            className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] text-[var(--text-heading)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] sm:inline-flex"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Desktop Search (>= 1024px) */}
          <div ref={searchContainerRef} className="relative hidden lg:block">
            <label htmlFor="desktop-search-input" className="sr-only">
              {t.searchMobilePlaceholder}
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              id="desktop-search-input"
              type="search"
              value={query}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              placeholder={t.searchPlaceholder}
              className="w-44 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] py-1.5 pl-9 pr-3 text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:bg-[var(--bg-surface)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)] xl:w-52"
            />

            {searchOpen && query.trim().length > 0 && (
              <div
                role="region"
                aria-label="Resultados da busca"
                className="custom-scroll absolute right-0 mt-2 w-80 overflow-hidden rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] shadow-lg sm:w-96"
              >
                {results.length === 0 ? (
                  <p className="px-4 py-5 text-center text-sm text-[var(--text-muted)]">
                    {t.noResults} &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <ul className="custom-scroll max-h-80 divide-y divide-[var(--border-soft)] overflow-y-auto">
                    {results.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleResultClick(item)}
                          className="flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--bg-elevated)] focus-visible:bg-[var(--bg-elevated)] focus-visible:outline-none"
                        >
                          <span className="mt-0.5 shrink-0 text-[var(--text-heading)]">
                            {item.type === 'course' && <BookOpen className="h-4 w-4" />}
                            {item.type === 'lesson' && <PlayCircle className="h-4 w-4" />}
                            {item.type === 'professor' && (
                              <User className="h-4 w-4 text-[var(--accent-crimson)]" />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-[var(--text-ink)]">
                              {item.title}
                            </span>
                            <span className="block truncate text-xs text-[var(--text-muted)]">
                              {item.subtitle}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('profile')}
            aria-label={`${t.nav.profile}: ${profile.name}`}
            className="h-8 w-8 shrink-0 cursor-pointer overflow-hidden rounded-full border-2 border-[var(--accent-gold)] bg-[var(--bg-elevated)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] sm:h-9 sm:w-9"
          >
            <UserAvatarImage name={profile.name} />
          </button>
        </div>
      </div>
    </header>

      {/* Full-screen Mobile & Tablet Menu Overlay (< 1024px) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal"
          className="fixed inset-0 z-50 flex flex-col bg-[var(--bg-surface)] lg:hidden"
        >
          {/* Overlay Header: ONLY Close (X), Centered Logo + Name, Profile Photo */}
          <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-[var(--border-main)] px-3 py-2.5 sm:gap-3 sm:px-6">
            <div className="flex items-center justify-self-start">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar menu"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] text-[var(--text-heading)] sm:h-10 sm:w-10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('home')}
              aria-label={t.nav.home}
              className="flex shrink-0 cursor-pointer items-center justify-self-center gap-2 whitespace-nowrap rounded-[5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] sm:gap-2.5"
            >
              <BrandLogo className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
              <span className="font-serif-display shrink-0 text-base font-bold tracking-tight whitespace-nowrap text-[var(--text-heading)] sm:text-lg">
                Diogo Silas
              </span>
            </button>

            <div className="flex items-center justify-self-end">
              <button
                type="button"
                onClick={() => handleNavClick('profile')}
                aria-label={`${t.nav.profile}: ${profile.name}`}
                className="h-8 w-8 shrink-0 cursor-pointer overflow-hidden rounded-full border-2 border-[var(--accent-gold)] bg-[var(--bg-elevated)] sm:h-9 sm:w-9"
              >
                <UserAvatarImage name={profile.name} />
              </button>
            </div>
          </div>

          {/* Overlay Scrollable Content */}
          <div className="custom-scroll flex-1 overflow-y-auto px-4 pb-8 pt-5 sm:px-6">
            <div className="mx-auto flex max-w-lg flex-col gap-5">
              {/* Search */}
              <div className="relative">
                <label htmlFor="mobile-search-input" className="sr-only">
                  {t.searchMobilePlaceholder}
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                />
                <input
                  id="mobile-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchMobilePlaceholder}
                  className="w-full rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] py-2.5 pl-9 pr-3 text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
                />
                {query.trim().length > 0 && (
                  <div className="custom-scroll mt-2 max-h-60 overflow-y-auto rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)]">
                    {results.length === 0 ? (
                      <p className="px-4 py-3 text-sm text-[var(--text-muted)]">
                        {t.noResultsShort}
                      </p>
                    ) : (
                      <ul className="divide-y divide-[var(--border-soft)]">
                        {results.map((item) => (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => handleResultClick(item)}
                              className="flex w-full cursor-pointer items-start gap-3 px-3 py-2.5 text-left hover:bg-[var(--bg-elevated)]"
                            >
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-medium text-[var(--text-ink)]">
                                  {item.title}
                                </span>
                                <span className="block truncate text-xs text-[var(--text-muted)]">
                                  {item.subtitle}
                                </span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation Links */}
              <nav aria-label="Menu móvel" className="flex flex-col divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
                {navItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleNavClick(item.key)}
                    className={`flex w-full cursor-pointer items-center justify-between px-2 py-3.5 text-left font-serif-display text-lg transition-colors ${
                      item.isActive
                        ? 'font-bold text-[var(--accent-gold-text)]'
                        : 'font-medium text-[var(--text-heading)] hover:text-[var(--accent-crimson)]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>

              {/* Theme & Language Controls inside the Menu */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] px-4 py-2.5 text-sm font-semibold text-[var(--text-heading)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-elevated)]"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{theme === 'dark' ? t.themeToLight : t.themeToDark}</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleLang}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-page)] px-4 py-2.5 text-sm font-semibold text-[var(--text-heading)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-elevated)]"
                >
                  <Globe className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>{lang === 'pt' ? 'English (EN)' : 'Português (PT)'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
