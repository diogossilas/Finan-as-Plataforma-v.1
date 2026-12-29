import { useState, useEffect, useMemo } from 'react';
import { COURSES, PROFESSORS } from './data';
import { AppView, CommentItem, Language, ThemeMode, UserProfile } from './types/academy';
import {
  buildLeaderboard,
  calculateXP,
  getAllLessons,
  getAllModulesCount,
  getCompletedCoursesCount,
  getCompletedModulesCount,
  getCourseLessons,
  getPatenteInfo,
  getTotalCompletedHours,
} from './utils/academy';
import {
  loadComments,
  loadCompletedLessons,
  loadLanguage,
  loadTheme,
  loadUserProfile,
  saveComments,
  saveCompletedLessons,
  saveLanguage,
  saveTheme,
  saveUserProfile,
} from './utils/storage';
import {
  getLocalizedCourse,
  getLocalizedProfessor,
  UI_TEXT,
} from './i18n/translations';
import {
  AboutSection,
  ClassroomView,
  CourseCard,
  Footer,
  Header,
  HeroCarousel,
  ProfessorsView,
  ProfileView,
  RankingView,
} from './components';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    COURSES[0].modules[0].lessons[0].id
  );
  const [highlightedProfessorId, setHighlightedProfessorId] = useState<string | null>(null);

  const [completedIds, setCompletedIds] = useState<string[]>(() => loadCompletedLessons());
  const [comments, setComments] = useState<CommentItem[]>(() => loadComments());
  const [profile, setProfile] = useState<UserProfile>(() => loadUserProfile());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [lang, setLang] = useState<Language>(() => loadLanguage());

  useEffect(() => {
    saveCompletedLessons(completedIds);
  }, [completedIds]);

  useEffect(() => {
    saveComments(comments);
  }, [comments]);

  useEffect(() => {
    saveUserProfile(profile);
  }, [profile]);

  useEffect(() => {
    saveTheme(theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.title = lang === 'en' ? 'Diogo Silas — Finance' : 'Diogo Silas — Finanças';
  }, [lang]);

  const localizedCourses = useMemo(
    () => COURSES.map((c) => getLocalizedCourse(c, lang)),
    [lang]
  );
  const localizedProfessors = useMemo(
    () => PROFESSORS.map((p) => getLocalizedProfessor(p, lang)),
    [lang]
  );
  const localizedProfessorsById = useMemo(
    () => Object.fromEntries(localizedProfessors.map((p) => [p.id, p])),
    [localizedProfessors]
  );

  const t = UI_TEXT[lang];

  const completedCoursesCount = getCompletedCoursesCount(COURSES, completedIds);
  const completedModulesCount = getCompletedModulesCount(COURSES, completedIds);
  const totalModulesCount = getAllModulesCount(COURSES);
  const totalXp = calculateXP(COURSES, completedIds, comments.length);
  const totalLessonsCount = getAllLessons(COURSES).length;
  const totalHours = getTotalCompletedHours(COURSES, completedIds);
  const patente = getPatenteInfo(totalXp);
  const userRank =
    buildLeaderboard(
      profile,
      totalXp,
      completedIds.length,
      totalHours,
      completedModulesCount,
      completedCoursesCount,
      comments.length
    ).find((e) => e.isCurrentUser)?.rank ?? 100;

  const activeCourse =
    localizedCourses.find((c) => c.id === selectedCourseId) || localizedCourses[0];
  const activeCourseLessons = getCourseLessons(activeCourse);
  const activeLesson =
    activeCourseLessons.find((l) => l.id === selectedLessonId) ||
    activeCourseLessons[0];

  const handleOpenCourse = (courseId: string, lessonId?: string) => {
    const targetCourse =
      localizedCourses.find((c) => c.id === courseId) || localizedCourses[0];
    const targetLessons = getCourseLessons(targetCourse);
    const chosenLesson =
      (lessonId && targetLessons.find((l) => l.id === lessonId)) ||
      targetLessons.find((l) => !completedIds.includes(l.id)) ||
      targetLessons[0];

    setSelectedCourseId(targetCourse.id);
    if (chosenLesson) {
      setSelectedLessonId(chosenLesson.id);
    }
    setActiveView('classroom');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProfessor = (professorId: string) => {
    setHighlightedProfessorId(professorId);
    setActiveView('professors');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    setCompletedIds((prev) =>
      prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  const handleCompleteModule = (lessonIds: string[]) => {
    setCompletedIds((prev) => {
      const allDone = lessonIds.every((id) => prev.includes(id));
      if (allDone) {
        return prev.filter((id) => !lessonIds.includes(id));
      }
      return Array.from(new Set([...prev, ...lessonIds]));
    });
  };

  const handleCompleteAndNext = (
    currentLessonId: string,
    nextLessonId: string | null
  ) => {
    setCompletedIds((prev) =>
      prev.includes(currentLessonId) ? prev : [...prev, currentLessonId]
    );
    if (nextLessonId) {
      setSelectedLessonId(nextLessonId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddComment = (lessonId: string, text: string) => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const nextComment: CommentItem = {
      id: `cmt-${Date.now()}`,
      lessonId,
      author: profile.name,
      text,
      createdAt: formattedDate,
    };
    setComments((prev) => [nextComment, ...prev]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-ink)]">
      <Header
        activeView={activeView}
        onNavigate={(view) => {
          if (view !== 'professors') setHighlightedProfessorId(null);
          setActiveView(view);
        }}
        onScrollToSection={handleScrollToSection}
        onSelectCourse={handleOpenCourse}
        onSelectProfessor={handleOpenProfessor}
        profile={profile}
        courses={localizedCourses}
        professors={localizedProfessors}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'))}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <HeroCarousel
              profile={profile}
              patente={patente}
              courses={localizedCourses}
              completedLessonsCount={completedIds.length}
              totalLessonsCount={totalLessonsCount}
              completedModulesCount={completedModulesCount}
              completedCoursesCount={completedCoursesCount}
              commentsCount={comments.length}
              totalXp={totalXp}
              userRank={userRank}
              lang={lang}
            />

            {/* Courses Grid: max 4 per row */}
            <section
              id="cursos"
              aria-labelledby="cursos-heading"
              className="mx-auto max-w-[1280px] px-4 pt-14 sm:px-6 lg:px-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--border-main)] pb-4">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2
                    id="cursos-heading"
                    className="font-serif-display text-2xl font-bold text-[var(--text-heading)] sm:text-3xl"
                  >
                    {t.coursesSection.heading}
                  </h2>
                  <span className="font-mono text-xs font-medium tabular-nums text-[var(--accent-gold-text)]">
                    {t.coursesSection.summary(localizedCourses.length, totalLessonsCount)}
                  </span>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {localizedCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    completedIds={completedIds}
                    onSelect={(id) => handleOpenCourse(id)}
                    lang={lang}
                  />
                ))}
              </div>
            </section>

            <AboutSection
              coursesCount={localizedCourses.length}
              modulesCount={totalModulesCount}
              lessonsCount={totalLessonsCount}
              professorsCount={localizedProfessors.length}
              lang={lang}
            />
          </>
        )}

        {activeView === 'classroom' && activeLesson && (
          <ClassroomView
            course={activeCourse}
            activeLesson={activeLesson}
            professorsById={localizedProfessorsById}
            completedIds={completedIds}
            comments={comments}
            profile={profile}
            onBackHome={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectLesson={(lessonId) => setSelectedLessonId(lessonId)}
            onSelectProfessor={handleOpenProfessor}
            onToggleLessonComplete={handleToggleLessonComplete}
            onCompleteModule={handleCompleteModule}
            onCompleteAndNext={handleCompleteAndNext}
            onAddComment={handleAddComment}
            lang={lang}
          />
        )}

        {activeView === 'professors' && (
          <ProfessorsView
            professors={localizedProfessors}
            courses={localizedCourses}
            highlightedProfessorId={highlightedProfessorId}
            onBackHome={() => {
              setHighlightedProfessorId(null);
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenLesson={handleOpenCourse}
            lang={lang}
          />
        )}

        {activeView === 'ranking' && (
          <RankingView
            courses={localizedCourses}
            completedIds={completedIds}
            commentsCount={comments.length}
            profile={profile}
            onBackHome={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            lang={lang}
          />
        )}

        {activeView === 'profile' && (
          <ProfileView
            profile={profile}
            courses={localizedCourses}
            completedIds={completedIds}
            commentsCount={comments.length}
            onSaveProfile={(next) => setProfile(next)}
            onOpenCourse={(courseId) => handleOpenCourse(courseId)}
            onBackHome={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            lang={lang}
          />
        )}
      </main>

      <Footer
        onNavigate={(view) => setActiveView(view)}
        onScrollToSection={handleScrollToSection}
        lang={lang}
      />
    </div>
  );
}
