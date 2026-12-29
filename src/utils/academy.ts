import { Course, Lesson, LessonTheme, Professor, RankingEntry, UserProfile } from '../types/academy';
import { THEME_ORDER } from '../data';

export interface CourseStats {
  totalLessons: number;
  completedLessons: number;
  progressPct: number;
  totalMinutes: number;
  formattedDuration: string;
}

export interface SearchResultItem {
  type: 'course' | 'lesson' | 'professor';
  id: string;
  title: string;
  subtitle: string;
  courseId?: string;
  lessonId?: string;
  professorId?: string;
}

export interface PatenteInfo {
  level: number;
  totalLevels: number;
  name: string;
  minXp: number;
  nextName: string | null;
  nextMinXp: number | null;
  progressToNextPct: number;
  xpToNext: number;
}

export const XP_RULES = {
  lesson: 100,
  module: 200,
  course: 500,
  comment: 20,
} as const;

export const PATENTES: Array<{ name: string; minXp: number }> = [
  { name: 'Aprendiz', minXp: 0 },
  { name: 'Analista Júnior', minXp: 400 },
  { name: 'Analista Pleno', minXp: 950 },
  { name: 'Analista Sênior', minXp: 1600 },
  { name: 'Especialista de Renda', minXp: 2500 },
  { name: 'Gestor de Carteira', minXp: 3600 },
  { name: 'Estrategista Macro', minXp: 5000 },
  { name: 'Diretor de Research', minXp: 6800 },
  { name: 'Sócio do Comitê', minXp: 9000 },
];

export function formatMinutesAsDuration(totalMinutes: number): string {
  const safe = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(safe / 60);
  const mins = safe % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function getAllLessons(courses: Course[]): Lesson[] {
  return courses.flatMap((c) => c.modules.flatMap((m) => m.lessons));
}

export function getAllModulesCount(courses: Course[]): number {
  return courses.reduce((acc, c) => acc + c.modules.length, 0);
}

export function getCourseLessons(course: Course): Lesson[] {
  return course.modules.flatMap((m) => m.lessons);
}

export function getCourseStats(course: Course, completedIds: string[]): CourseStats {
  const lessons = getCourseLessons(course);
  const completedSet = new Set(completedIds);
  const totalLessons = lessons.length;
  const completedLessons = lessons.filter((l) => completedSet.has(l.id)).length;
  const progressPct = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);
  const totalMinutes = lessons.reduce((acc, l) => acc + l.durationMinutes, 0);

  return {
    totalLessons,
    completedLessons,
    progressPct,
    totalMinutes,
    formattedDuration: formatMinutesAsDuration(totalMinutes),
  };
}

export function getCompletedModulesCount(courses: Course[], completedIds: string[]): number {
  const completedSet = new Set(completedIds);
  let count = 0;
  for (const course of courses) {
    for (const mod of course.modules) {
      if (mod.lessons.length > 0 && mod.lessons.every((l) => completedSet.has(l.id))) {
        count += 1;
      }
    }
  }
  return count;
}

export function getCompletedCoursesCount(courses: Course[], completedIds: string[]): number {
  return courses.filter((course) => {
    const stats = getCourseStats(course, completedIds);
    return stats.totalLessons > 0 && stats.completedLessons === stats.totalLessons;
  }).length;
}

export function calculateXP(
  courses: Course[],
  completedIds: string[],
  commentCount: number
): number {
  const allLessons = getAllLessons(courses);
  const validLessonIds = new Set(allLessons.map((l) => l.id));
  const validCompletedCount = new Set(completedIds.filter((id) => validLessonIds.has(id))).size;
  const completedModules = getCompletedModulesCount(courses, completedIds);
  const completedCourses = getCompletedCoursesCount(courses, completedIds);
  const safeComments = Math.max(0, commentCount);

  return (
    validCompletedCount * XP_RULES.lesson +
    completedModules * XP_RULES.module +
    completedCourses * XP_RULES.course +
    safeComments * XP_RULES.comment
  );
}

export function getTotalCompletedHours(courses: Course[], completedIds: string[]): number {
  const completedSet = new Set(completedIds);
  const mins = getAllLessons(courses)
    .filter((l) => completedSet.has(l.id))
    .reduce((acc, l) => acc + l.durationMinutes, 0);
  return Math.round((mins / 60) * 10) / 10;
}

export function getPatenteInfo(xp: number): PatenteInfo {
  const safeXp = Math.max(0, xp);
  let idx = 0;
  for (let i = 0; i < PATENTES.length; i++) {
    if (safeXp >= PATENTES[i].minXp) {
      idx = i;
    }
  }
  const current = PATENTES[idx];
  const next = idx + 1 < PATENTES.length ? PATENTES[idx + 1] : null;
  if (!next) {
    return {
      level: idx + 1,
      totalLevels: PATENTES.length,
      name: current.name,
      minXp: current.minXp,
      nextName: null,
      nextMinXp: null,
      progressToNextPct: 100,
      xpToNext: 0,
    };
  }
  const span = next.minXp - current.minXp;
  const gained = safeXp - current.minXp;
  const progressToNextPct = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  return {
    level: idx + 1,
    totalLevels: PATENTES.length,
    name: current.name,
    minXp: current.minXp,
    nextName: next.name,
    nextMinXp: next.minXp,
    progressToNextPct,
    xpToNext: Math.max(0, next.minXp - safeXp),
  };
}

export function getAdjacentLesson(
  course: Course,
  currentLessonId: string,
  direction: 'next' | 'prev'
): Lesson | null {
  const lessons = getCourseLessons(course);
  const index = lessons.findIndex((l) => l.id === currentLessonId);
  if (index === -1) return null;
  const targetIndex = direction === 'next' ? index + 1 : index - 1;
  if (targetIndex < 0 || targetIndex >= lessons.length) return null;
  return lessons[targetIndex];
}

export function getLessonsForSpeaker(
  courses: Course[],
  speakerId: string
): Array<{ course: Course; lesson: Lesson; roleInLesson: 'professor' | 'convidado' }> {
  const results: Array<{ course: Course; lesson: Lesson; roleInLesson: 'professor' | 'convidado' }> = [];
  for (const course of courses) {
    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        if (lesson.speakerIds.includes(speakerId) || lesson.guestIds.includes(speakerId)) {
          const isGuest = lesson.isGuestSession || lesson.guestIds.includes(speakerId);
          results.push({
            course,
            lesson,
            roleInLesson: isGuest ? 'convidado' : 'professor',
          });
        }
      }
    }
  }
  return results;
}

export interface SpeakerPlaylistGroup {
  theme: LessonTheme;
  items: Array<{ course: Course; lesson: Lesson; roleInLesson: 'professor' | 'convidado' }>;
}

export function getPlaylistsForSpeaker(
  courses: Course[],
  speakerId: string,
  filterTheme: LessonTheme | 'all' = 'all'
): SpeakerPlaylistGroup[] {
  const lessons = getLessonsForSpeaker(courses, speakerId);
  const grouped = new Map<LessonTheme, SpeakerPlaylistGroup['items']>();
  for (const item of lessons) {
    const theme: LessonTheme = item.lesson.theme ?? 'financas';
    if (filterTheme !== 'all' && theme !== filterTheme) continue;
    const bucket = grouped.get(theme) ?? [];
    bucket.push(item);
    grouped.set(theme, bucket);
  }
  return THEME_ORDER.filter((t) => grouped.has(t)).map((theme) => ({
    theme,
    items: grouped.get(theme) ?? [],
  }));
}

export function getCourseThemes(course: Course): LessonTheme[] {
  const found = new Set<LessonTheme>();
  for (const mod of course.modules) {
    if (mod.theme) found.add(mod.theme);
    for (const lesson of mod.lessons) {
      if (lesson.theme) found.add(lesson.theme);
    }
  }
  return THEME_ORDER.filter((t) => found.has(t));
}

export function searchCatalog(
  courses: Course[],
  professors: Professor[],
  query: string
): SearchResultItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const results: SearchResultItem[] = [];

  for (const prof of professors) {
    if (
      prof.name.toLowerCase().includes(normalized) ||
      prof.institution.toLowerCase().includes(normalized) ||
      prof.specialty.toLowerCase().includes(normalized)
    ) {
      results.push({
        type: 'professor',
        id: `prof-${prof.id}`,
        title: prof.name,
        subtitle: `${prof.shortRole} · ${prof.institution}`,
        professorId: prof.id,
      });
    }
  }

  for (const course of courses) {
    if (
      course.title.toLowerCase().includes(normalized) ||
      course.subtitle.toLowerCase().includes(normalized)
    ) {
      results.push({
        type: 'course',
        id: `course-${course.id}`,
        title: course.title,
        subtitle: `${course.shortTitle} · ${course.level}`,
        courseId: course.id,
      });
    }

    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        if (
          lesson.title.toLowerCase().includes(normalized) ||
          lesson.speakerDisplay.toLowerCase().includes(normalized) ||
          lesson.description.toLowerCase().includes(normalized) ||
          (lesson.playlistTitle && lesson.playlistTitle.toLowerCase().includes(normalized)) ||
          (lesson.theme && lesson.theme.toLowerCase().includes(normalized))
        ) {
          results.push({
            type: 'lesson',
            id: `lesson-${lesson.id}`,
            title: `${lesson.code} ${lesson.title}`,
            subtitle: `${lesson.speakerDisplay} · ${course.shortTitle}`,
            courseId: course.id,
            lessonId: lesson.id,
          });
        }
      }
    }
  }

  return results.slice(0, 12);
}

const FIRST_NAMES = [
  'Rafael', 'Helena', 'Matheus', 'Beatriz', 'Lucas', 'Sofia', 'Henrique', 'Camila',
  'Gabriel', 'Ana Clara', 'Pedro', 'Larissa', 'Tiago', 'Isabela', 'Eduardo', 'Mariana',
  'Bruno', 'Carolina', 'Gustavo', 'Amanda', 'Felipe', 'Juliana', 'Vinícius', 'Fernanda',
  'André', 'Natália', 'Rodrigo', 'Letícia', 'Daniel', 'Bianca', 'Leonardo', 'Raquel',
  'Marcelo', 'Patrícia', 'Arthur', 'Luiza', 'Caio', 'Lorena', 'Diego', 'Vitória',
  'Fábio', 'Renata', 'Murilo', 'Clarissa', 'Otávio', 'Giovanna', 'Sérgio', 'Manuela',
  'Alexandre', 'Yasmin', 'Igor', 'Priscila', 'Vitor', 'Tatiane', 'Bernardo', 'Lívia',
  'César', 'Sabrina', 'Davi', 'Heloísa', 'Enzo', 'Aline', 'Hugo', 'Bárbara',
  'João', 'Nicole', 'Samuel', 'Bruna', 'Augusto', 'Vanessa', 'Renan', 'Débora',
  'Breno', 'Catarina', 'Danilo', 'Evelyn', 'Maurício', 'Eduarda', 'Heitor', 'Talita',
  'Jonas', 'Adriana', 'Paulo', 'Mirella', 'Rômulo', 'Simone', 'Elias', 'Viviane',
  'Leandro', 'Isadora', 'Márcio', 'Flávia', 'Kléber', 'Jéssica', 'Nathan', 'Monique',
  'Wesley', 'Elisa', 'Raul',
];

const LAST_NAMES = [
  'Monteiro', 'Vasconcelos', 'Alencar', 'Siqueira', 'Cavalcanti', 'Lindqvist', 'Tavares', 'Nogueira',
  'Rezende', 'Ferreira', 'Moura', 'Mendonça', 'Barbosa', 'Rocha', 'Cardoso', 'Duarte',
  'Ribeiro', 'Pacheco', 'Menezes', 'Fonseca', 'Azevedo', 'Teixeira', 'Carvalho', 'Borges',
  'Peixoto', 'Andrade', 'Gomes', 'Cunha', 'Moreira', 'Barros', 'Correia', 'Nunes',
  'Pinheiro', 'Melo', 'Freitas', 'Soares', 'Vieira', 'Castelo', 'Bittencourt', 'Guedes',
  'Sampaio', 'Lacerda', 'Prado', 'Camargo', 'Medeiros', 'Ramos', 'Oliveira', 'Brandão',
  'Aguiar', 'Bastos', 'Dantas', 'Coelho', 'Farias', 'Magalhães', 'Toledo', 'Vargas',
  'Novaes', 'Sá', 'Queiroz', 'Lins', 'Pereira', 'Araújo', 'Figueiredo', 'Campos',
  'Amaral', 'Torres', 'Machado', 'Brito', 'Rangel', 'Caldas', 'Morais', 'Viana',
  'Moraes', 'Couto', 'Teles', 'Neves', 'Assis', 'Guimarães', 'Bandeira', 'Ferraz',
  'Leite', 'Pinto', 'Sales', 'Lopes', 'Dias', 'Pires', 'César', 'Macedo',
  'Targino', 'Sarmento', 'Braga', 'Falcão', 'Xavier', 'Mello', 'Santana', 'Vilar',
  'Leme', 'Pimentel', 'Paiva',
];

function generateSeedStudents(): Array<Omit<RankingEntry, 'rank'>> {
  const list: Array<Omit<RankingEntry, 'rank'>> = [];
  for (let i = 0; i < 99; i++) {
    const first = FIRST_NAMES[i];
    const last = LAST_NAMES[i];
    const name = `${first} ${last}`;
    const lessons = Math.max(1, Math.round(41 - i * 0.41));
    const modules = Math.min(18, Math.floor(lessons / 2.25));
    const courses = Math.min(6, Math.floor(modules / 3));
    const comments = Math.max(0, Math.round((99 - i) * 0.45 + (i % 5 === 0 ? 4 : i % 3)));
    const xp =
      lessons * XP_RULES.lesson +
      modules * XP_RULES.module +
      courses * XP_RULES.course +
      comments * XP_RULES.comment;
    const hours = Math.round((lessons * 0.72 + (i % 4) * 0.15) * 10) / 10;
    const streakDays = Math.max(1, Math.round((99 - i) * 0.34));

    list.push({
      id: `seed-student-${i + 1}`,
      name,
      initials: getInitials(name),
      patente: getPatenteInfo(xp).name,
      lessons,
      modules,
      courses,
      comments,
      hours,
      streakDays,
      xp,
    });
  }
  return list;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const SEED_STUDENTS: Array<Omit<RankingEntry, 'rank'>> = generateSeedStudents();

export function buildLeaderboard(
  profile: UserProfile,
  userXp: number,
  userCompletedLessons: number,
  userHours: number,
  userModules = 0,
  userCourses = 0,
  userComments = 0
): RankingEntry[] {
  const patente = getPatenteInfo(userXp).name;
  const userEntry: Omit<RankingEntry, 'rank'> = {
    id: 'current-user',
    name: profile.name || 'Estudante',
    initials: getInitials(profile.name || 'DS'),
    patente,
    lessons: userCompletedLessons,
    modules: userModules,
    courses: userCourses,
    comments: userComments,
    hours: userHours,
    streakDays: Math.max(1, Math.min(30, userCompletedLessons)),
    xp: userXp,
    isCurrentUser: true,
  };

  const combined = [...SEED_STUDENTS, userEntry].sort((a, b) => {
    if (b.xp !== a.xp) return b.xp - a.xp;
    if (b.lessons !== a.lessons) return b.lessons - a.lessons;
    if (b.modules !== a.modules) return b.modules - a.modules;
    return a.isCurrentUser ? 1 : -1;
  });

  return combined.slice(0, 100).map((entry, idx) => ({
    ...entry,
    rank: idx + 1,
  }));
}
