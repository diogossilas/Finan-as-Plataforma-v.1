import { CommentItem, Language, ThemeMode, UserProfile } from '../types/academy';

const STORAGE_KEYS = {
  completedLessons: 'ds_financas_completed_v1',
  comments: 'ds_financas_comments_v1',
  profile: 'ds_financas_profile_v2',
  theme: 'ds_financas_theme_v3',
  language: 'ds_financas_lang_v2',
};

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Diogo Silas',
  handle: '@diogossilas',
  location: 'Brasil',
  bio: 'Acervo de estudos dedicado a finanças pessoais, macroeconomia, comportamento e mercado de capitais.',
  avatarColor: '#0E7490',
};

export function loadCompletedLessons(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.completedLessons);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveCompletedLessons(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.completedLessons, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
}

export function loadComments(): CommentItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.comments);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveComments(comments: CommentItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(comments));
  } catch {
    // ignore storage quota errors
  }
}

export function loadUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.profile);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  } catch {
    // ignore storage quota errors
  }
}

export function loadTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.theme);
    return raw === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch {
    // ignore storage quota errors
  }
}

export function loadLanguage(): Language {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.language);
    return raw === 'pt' ? 'pt' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(language: Language): void {
  try {
    localStorage.setItem(STORAGE_KEYS.language, language);
  } catch {
    // ignore storage quota errors
  }
}
