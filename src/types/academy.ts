export type SpeakerRole = 'professor' | 'convidado';

export type LessonTheme =
  | 'financas'
  | 'mentalidade'
  | 'rotina'
  | 'comportamento'
  | 'leitura'
  | 'carreira';

export interface ThemeMeta {
  id: LessonTheme;
  labelPt: string;
  labelEn: string;
  shortPt: string;
  shortEn: string;
  descriptionPt: string;
  descriptionEn: string;
}

export interface Professor {
  id: string;
  name: string;
  shortRole: string;
  institution: string;
  specialty: string;
  bio: string;
  initials: string;
  featuredRole: SpeakerRole;
  photoUrl?: string;
  avatarTone?: 'navy' | 'burgundy' | 'gold';
}

export interface Lesson {
  id: string;
  code: string;
  title: string;
  youtubeId: string;
  youtubeUrl: string;
  channelName: string;
  durationMinutes: number;
  durationLabel: string;
  language: 'PT-BR' | 'EN';
  speakerIds: string[];
  guestIds: string[];
  speakerDisplay: string;
  isGuestSession: boolean;
  description: string;
  keyTakeaways: string[];
  theme?: LessonTheme;
  playlistTitle?: string;
}

export interface Module {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  theme?: LessonTheme;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  rating: string;
  coverImage: string;
  artStyleNote: string;
  level: 'Fundamentos' | 'Intermediário' | 'Avançado';
  professorIds: string[];
  guestIds: string[];
  modules: Module[];
}

export interface CommentItem {
  id: string;
  lessonId: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  handle: string;
  location: string;
  bio: string;
  avatarColor: string;
}

export interface RankingEntry {
  rank: number;
  id: string;
  name: string;
  initials: string;
  patente: string;
  lessons: number;
  modules: number;
  courses: number;
  comments: number;
  hours: number;
  streakDays: number;
  xp: number;
  isCurrentUser?: boolean;
}

export type AppView = 'home' | 'classroom' | 'professors' | 'ranking' | 'profile';
export type Language = 'pt' | 'en';
export type ThemeMode = 'light' | 'dark';
