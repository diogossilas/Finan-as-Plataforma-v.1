import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Captions,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  CommentItem,
  Course,
  Language,
  Lesson,
  LessonTheme,
  Professor,
  UserProfile,
} from '../../types/academy';
import { getAdjacentLesson, getCourseStats, getCourseThemes } from '../../utils/academy';
import { getThemeLabel, UI_TEXT } from '../../i18n/translations';
import { ProfessorAvatar } from '../shared';

const COUNTDOWN_DURATION_MS = 10_000;

interface ClassroomViewProps {
  course: Course;
  activeLesson: Lesson;
  professorsById: Record<string, Professor>;
  completedIds: string[];
  comments: CommentItem[];
  profile: UserProfile;
  onBackHome: () => void;
  onSelectLesson: (lessonId: string) => void;
  onSelectProfessor: (professorId: string) => void;
  onToggleLessonComplete: (lessonId: string) => void;
  onCompleteModule: (lessonIds: string[]) => void;
  onCompleteAndNext: (currentLessonId: string, nextLessonId: string | null) => void;
  onAddComment: (lessonId: string, text: string) => void;
  lang: Language;
}

export const ClassroomView: React.FC<ClassroomViewProps> = ({
  course,
  activeLesson,
  professorsById,
  completedIds,
  comments,
  profile,
  onBackHome,
  onSelectLesson,
  onSelectProfessor,
  onToggleLessonComplete,
  onCompleteModule,
  onCompleteAndNext,
  onAddComment,
  lang,
}) => {
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(course.modules.map((m) => [m.id, true]))
  );
  const [themeFilter, setThemeFilter] = useState<LessonTheme | 'all'>('all');
  const [commentInput, setCommentInput] = useState('');
  const [commentError, setCommentError] = useState('');
  const [countdownOpen, setCountdownOpen] = useState(false);
  const [countdownPaused, setCountdownPaused] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [playerRestartKey, setPlayerRestartKey] = useState(0);
  const [playerAutoplay, setPlayerAutoplay] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    setExpandedModules(Object.fromEntries(course.modules.map((m) => [m.id, true])));
    setThemeFilter('all');
  }, [course.id]);

  useEffect(() => {
    setCountdownOpen(false);
    setCountdownPaused(false);
    setElapsedMs(0);
  }, [activeLesson.id, course.id]);

  const t = UI_TEXT[lang];
  const completedSet = new Set(completedIds);
  const isLessonCompleted = completedSet.has(activeLesson.id);
  const stats = getCourseStats(course, completedIds);
  const courseThemes = getCourseThemes(course);
  const visibleModules =
    themeFilter === 'all'
      ? course.modules
      : course.modules.filter(
          (m) => m.theme === themeFilter || m.lessons.some((l) => l.theme === themeFilter)
        );
  const prevLesson = getAdjacentLesson(course, activeLesson.id, 'prev');
  const nextLesson = getAdjacentLesson(course, activeLesson.id, 'next');

  const lessonComments = comments.filter((c) => c.lessonId === activeLesson.id);
  const allExpanded = visibleModules.every((m) => expandedModules[m.id] !== false);

  const toggleAllModules = () => {
    const target = !allExpanded;
    setExpandedModules(Object.fromEntries(course.modules.map((m) => [m.id, target])));
  };

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: prev[modId] === false }));
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed) {
      setCommentError(t.classroomView.commentError);
      return;
    }
    setCommentError('');
    onAddComment(activeLesson.id, trimmed);
    setCommentInput('');
  };

  const linkedSpeakers = Array.from(
    new Set([...activeLesson.speakerIds, ...activeLesson.guestIds])
  )
    .map((id) => professorsById[id])
    .filter(Boolean);

  const triggerLessonCompletionCountdown = useCallback(() => {
    if (!completedIds.includes(activeLesson.id)) {
      onToggleLessonComplete(activeLesson.id);
    }
    setElapsedMs(0);
    setCountdownPaused(false);
    setCountdownOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeLesson.id, completedIds, onToggleLessonComplete]);

  const handlePrimaryToggleComplete = () => {
    if (isLessonCompleted) {
      setCountdownOpen(false);
      setCountdownPaused(false);
      setElapsedMs(0);
      onToggleLessonComplete(activeLesson.id);
      return;
    }
    triggerLessonCompletionCountdown();
  };

  const handleRestartLesson = () => {
    setCountdownOpen(false);
    setCountdownPaused(false);
    setElapsedMs(0);
    setPlayerAutoplay(true);
    setPlayerRestartKey((prev) => prev + 1);
  };

  const handleGoNextNow = useCallback(() => {
    if (!nextLesson) return;
    setCountdownOpen(false);
    setCountdownPaused(false);
    setElapsedMs(0);
    setPlayerAutoplay(true);
    onCompleteAndNext(activeLesson.id, nextLesson.id);
  }, [activeLesson.id, nextLesson, onCompleteAndNext]);

  // Listen for YouTube player ending (playerState === 0) via iframe postMessage API
  useEffect(() => {
    const handlePlayerMessage = (event: MessageEvent) => {
      if (typeof event.origin === 'string' && !event.origin.includes('youtube.com')) {
        return;
      }
      let payload: { event?: string; info?: number | { playerState?: number } } | null = null;
      if (typeof event.data === 'string') {
        try {
          payload = JSON.parse(event.data);
        } catch {
          return;
        }
      } else if (event.data && typeof event.data === 'object') {
        payload = event.data as { event?: string; info?: number | { playerState?: number } };
      }
      if (!payload) return;
      const ended =
        (payload.event === 'onStateChange' && payload.info === 0) ||
        (payload.event === 'infoDelivery' &&
          typeof payload.info === 'object' &&
          payload.info !== null &&
          payload.info.playerState === 0);
      if (ended && !countdownOpen) {
        triggerLessonCompletionCountdown();
      }
    };

    window.addEventListener('message', handlePlayerMessage);
    return () => window.removeEventListener('message', handlePlayerMessage);
  }, [countdownOpen, triggerLessonCompletionCountdown]);

  // Advance elapsed timer from 0 to 10 seconds when overlay is open and not paused
  useEffect(() => {
    if (!countdownOpen || countdownPaused || !nextLesson) return;
    const interval = window.setInterval(() => {
      setElapsedMs((prev) => {
        const next = prev + 100;
        if (next >= COUNTDOWN_DURATION_MS) {
          return COUNTDOWN_DURATION_MS;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [countdownOpen, countdownPaused, nextLesson]);

  useEffect(() => {
    if (countdownOpen && !countdownPaused && nextLesson && elapsedMs >= COUNTDOWN_DURATION_MS) {
      handleGoNextNow();
    }
  }, [countdownOpen, countdownPaused, elapsedMs, handleGoNextNow, nextLesson]);

  const handleIframeLoad = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(JSON.stringify({ event: 'listening', id: activeLesson.youtubeId }), '*');
      win.postMessage(
        JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onStateChange'] }),
        '*'
      );
    } catch {
      // ignore cross-origin postMessage restriction
    }
  };

  const embedParams = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    enablejsapi: '1',
  });
  if (lang === 'en') {
    embedParams.set('cc_lang_pref', 'en');
  }
  if (playerAutoplay) {
    embedParams.set('autoplay', '1');
  }
  const embedUrl = `https://www.youtube.com/embed/${activeLesson.youtubeId}?${embedParams.toString()}`;
  const subtitlesUrl = `https://www.youtube.com/watch?v=${activeLesson.youtubeId}&cc_load_policy=1&cc_lang_pref=en`;
  const elapsedSec = Math.min(10, Math.floor(elapsedMs / 1000));
  const remainingSec = Math.max(0, Math.ceil((COUNTDOWN_DURATION_MS - elapsedMs) / 1000));
  const countdownPct = Math.min(100, Math.max(0, (elapsedMs / COUNTDOWN_DURATION_MS) * 100));

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Breadcrumb bar */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] text-sm font-medium text-[var(--text-body)] transition-colors hover:text-[var(--text-heading)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.classroomView.back}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Main Stage */}
        <div className="lg:col-span-8">
          {/* Responsive 16:9 YouTube Player / 0–10s Completion Countdown */}
          <div className="overflow-hidden rounded-[5px] border border-[var(--border-main)] bg-[#050709]">
            <div className="relative aspect-video w-full bg-[#050709]">
              {countdownOpen ? (
                <div
                  role="region"
                  aria-live="polite"
                  className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#050709] via-[#0C1015] to-[#11171E] px-5 py-6 text-center text-[#F1F6F9] sm:px-10"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#67E8F9]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {nextLesson
                        ? t.classroomView.countdownCompleted
                        : t.classroomView.countdownCourseCompleted}
                    </span>
                  </div>

                  {nextLesson ? (
                    <>
                      <h2 className="mt-3 font-serif-display text-2xl font-bold text-white sm:text-3xl">
                        {countdownPaused
                          ? t.classroomView.countdownPaused
                          : t.classroomView.countdownNextIn(remainingSec)}
                      </h2>
                      <p className="mt-2 max-w-xl text-sm font-medium text-[#22D3EE]">
                        {nextLesson.code} {nextLesson.title}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[#B6C2CE]">
                        {nextLesson.speakerDisplay} · {nextLesson.durationLabel}
                      </p>

                      {/* 0 to 10s Progress Bar */}
                      <div className="mt-5 w-full max-w-md">
                        <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-[#B6C2CE]">
                          <span>0s</span>
                          <span>{t.classroomView.countdownElapsed(elapsedSec)}</span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-[5px] bg-white/15">
                          <div
                            className="h-full bg-[#22D3EE] transition-all duration-100 ease-linear"
                            style={{ width: `${countdownPct}%` }}
                          />
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                        <button
                          type="button"
                          onClick={handleRestartLesson}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:text-sm"
                        >
                          <RotateCcw className="h-4 w-4" aria-hidden="true" />
                          <span>{t.classroomView.countdownRestart}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setCountdownPaused((prev) => !prev)}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:text-sm"
                        >
                          {countdownPaused ? (
                            <>
                              <Play className="h-4 w-4" aria-hidden="true" />
                              <span>{t.classroomView.countdownResume}</span>
                            </>
                          ) : (
                            <>
                              <Pause className="h-4 w-4" aria-hidden="true" />
                              <span>{t.classroomView.countdownPause}</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleGoNextNow}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] bg-[#0E7490] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0891B2] sm:text-sm"
                        >
                          <span>{t.classroomView.countdownGoNext}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <h2 className="mt-3 font-serif-display text-2xl font-bold text-white sm:text-3xl">
                        {t.classroomView.countdownCourseCompleted}
                      </h2>
                      <p className="mt-2 max-w-md text-sm text-[#B6C2CE]">
                        {t.classroomView.countdownCourseDoneBody}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={handleRestartLesson}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:text-sm"
                        >
                          <RotateCcw className="h-4 w-4" aria-hidden="true" />
                          <span>{t.classroomView.countdownRestart}</span>
                        </button>
                        <button
                          type="button"
                          onClick={onBackHome}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] bg-[#0E7490] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0891B2] sm:text-sm"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          <span>{t.classroomView.countdownBackCourses}</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <iframe
                  ref={iframeRef}
                  key={`${activeLesson.youtubeId}-${lang}-${playerRestartKey}`}
                  src={embedUrl}
                  title={`${activeLesson.code} ${activeLesson.title}`}
                  onLoad={handleIframeLoad}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}
            </div>
          </div>

          {/* Lesson Title & Completion Button */}
          <div className="mt-5 flex flex-col justify-between gap-4 border-b border-[var(--border-main)] pb-5 sm:flex-row sm:items-start">
            <div className="min-w-0 flex-1">
              <h1 className="font-serif-display text-2xl font-bold leading-snug text-[var(--text-heading)] sm:text-3xl">
                {activeLesson.code} {activeLesson.title}
              </h1>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--text-body)]">
                <span className="font-semibold text-[var(--accent-crimson)]">
                  {activeLesson.speakerDisplay}
                </span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  ·
                </span>
                <span className="font-mono tabular-nums">{activeLesson.durationLabel}</span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  ·
                </span>
                <span>{activeLesson.language}</span>
                {activeLesson.theme && (
                  <>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      ·
                    </span>
                    <span className="font-medium text-[var(--accent-gold-text)]">
                      {getThemeLabel(activeLesson.theme, lang)}
                    </span>
                  </>
                )}
                {activeLesson.isGuestSession && (
                  <>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      ·
                    </span>
                    <span className="font-medium text-[var(--accent-olive)]">
                      {t.classroomView.guestBadge}
                    </span>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handlePrimaryToggleComplete}
              aria-pressed={isLessonCompleted}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[5px] border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] ${
                isLessonCompleted
                  ? 'border-[var(--accent-olive)] bg-[var(--accent-olive)] text-white'
                  : 'border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:border-[var(--accent-gold)] hover:bg-[var(--bg-elevated)]'
              }`}
            >
              {isLessonCompleted ? (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{t.classroomView.doneLabel}</span>
                </>
              ) : (
                <>
                  <Circle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.classroomView.markDone}</span>
                </>
              )}
            </button>
          </div>

          {/* Lesson Description & Speakers */}
          <section className="mt-6 space-y-5">
            <div>
              <h2 className="font-serif-display text-lg font-bold text-[var(--text-heading)]">
                {t.classroomView.aboutLesson}
              </h2>
              <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                {t.classroomView.coursePrefix} {course.title}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
                {activeLesson.description}
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border-soft)] pt-3">
                <a
                  href={subtitlesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-gold-text)] hover:underline"
                >
                  <Captions className="h-4 w-4" aria-hidden="true" />
                  <span>{t.classroomView.subtitlesAvailable}</span>
                </a>
                <a
                  href={activeLesson.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-heading)] hover:text-[var(--accent-crimson)] hover:underline"
                >
                  <span>{t.classroomView.openYoutube(activeLesson.channelName)}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {activeLesson.keyTakeaways.length > 0 && (
              <div className="pt-1">
                <h3 className="text-sm font-bold text-[var(--text-ink)]">
                  {t.classroomView.keyTopics}
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-body)]">
                  {activeLesson.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {linkedSpeakers.length > 0 && (
              <div className="pt-1">
                <h3 className="text-sm font-bold text-[var(--text-ink)]">
                  {t.classroomView.speakers}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {linkedSpeakers.map((speaker) => (
                    <button
                      key={speaker.id}
                      type="button"
                      onClick={() => onSelectProfessor(speaker.id)}
                      className="flex cursor-pointer items-center gap-3 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] px-3.5 py-2 text-left transition-colors hover:border-[var(--accent-gold)]"
                    >
                      <ProfessorAvatar professor={speaker} size="sm" />
                      <span>
                        <span className="block text-xs font-bold text-[var(--text-heading)]">
                          {speaker.name}
                        </span>
                        <span className="block text-[11px] text-[var(--text-muted)]">
                          {speaker.institution}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Lesson Prev / Next Navigation */}
          <nav
            aria-label="Navegação entre aulas"
            className="mt-8 flex items-center justify-between gap-4 border-y border-[var(--border-main)] py-4"
          >
            <button
              type="button"
              disabled={!prevLesson}
              onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-elevated)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t.classroomView.prevLesson}</span>
            </button>

            <button
              type="button"
              disabled={!nextLesson}
              onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-elevated)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>{t.classroomView.nextLesson}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>

          {/* Comments Section */}
          <section className="mt-8" aria-label="Comentários">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-[var(--accent-crimson)]" aria-hidden="true" />
              <h2 className="font-serif-display text-lg font-bold text-[var(--text-heading)]">
                {t.classroomView.commentsHeading(lessonComments.length)}
              </h2>
            </div>

            <form onSubmit={handleCommentSubmit} className="mt-4">
              <label htmlFor="lesson-comment-input" className="sr-only">
                {t.classroomView.commentPlaceholder}
              </label>
              <textarea
                id="lesson-comment-input"
                rows={3}
                value={commentInput}
                onChange={(e) => {
                  setCommentInput(e.target.value);
                  if (commentError) setCommentError('');
                }}
                placeholder={t.classroomView.commentPlaceholder}
                className="w-full rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] p-3.5 text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]"
              />
              {commentError && (
                <p className="mt-1.5 text-xs font-medium text-[var(--accent-crimson)]" role="alert">
                  {commentError}
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[var(--text-muted)]">
                  {t.classroomView.commentPostingAs(profile.name)}
                </span>
                <button
                  type="submit"
                  className="cursor-pointer rounded-[5px] bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
                >
                  {t.classroomView.sendComment}
                </button>
              </div>
            </form>

            {lessonComments.length > 0 && (
              <ul className="mt-6 space-y-3">
                {lessonComments.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] p-4"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span className="font-semibold text-[var(--text-heading)]">
                        {item.author}
                      </span>
                      <span className="font-mono">{item.createdAt}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Right Sticky Modules Sidebar */}
        <aside
          aria-label="Módulos e aulas do curso"
          className="lg:sticky lg:top-20 lg:col-span-4"
        >
          <div className="rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-heading)]">
                {t.classroomView.progressLabel(
                  stats.completedLessons,
                  stats.totalLessons,
                  stats.progressPct
                )}
              </span>
              <button
                type="button"
                onClick={toggleAllModules}
                className="cursor-pointer text-xs font-semibold text-[var(--accent-crimson)] hover:underline whitespace-nowrap"
              >
                {allExpanded ? t.classroomView.collapseAll : t.classroomView.expandAll}
              </button>
            </div>

            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-[5px] bg-[var(--bg-deep)]">
              <div
                className="h-full bg-[var(--accent-olive)] transition-all duration-300"
                style={{ width: `${stats.progressPct}%` }}
              />
            </div>

            {courseThemes.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border-soft)] pt-3">
                <button
                  type="button"
                  onClick={() => setThemeFilter('all')}
                  className={`cursor-pointer rounded-[5px] border px-2 py-1 text-[11px] font-semibold transition-colors ${
                    themeFilter === 'all'
                      ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#050709]'
                      : 'border-[var(--border-soft)] bg-[var(--bg-page)] text-[var(--text-body)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  {t.classroomView.allThemesTab}
                </button>
                {courseThemes.map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => setThemeFilter(theme)}
                    className={`cursor-pointer rounded-[5px] border px-2 py-1 text-[11px] font-semibold transition-colors ${
                      themeFilter === theme
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#050709]'
                        : 'border-[var(--border-soft)] bg-[var(--bg-page)] text-[var(--text-body)] hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    {getThemeLabel(theme, lang, true)}
                  </button>
                ))}
              </div>
            )}

            <div className="custom-scroll mt-4 space-y-3 lg:max-h-[calc(100vh-22rem)] lg:overflow-y-auto lg:pr-1">
              {visibleModules.length === 0 && (
                <p className="py-4 text-center text-xs text-[var(--text-muted)]">
                  {t.classroomView.emptyTheme}
                </p>
              )}
              {visibleModules.map((mod) => {
                const isOpen = expandedModules[mod.id] !== false;
                const modCompletedCount = mod.lessons.filter((l) =>
                  completedSet.has(l.id)
                ).length;
                const modAllDone =
                  mod.lessons.length > 0 && modCompletedCount === mod.lessons.length;

                return (
                  <div
                    key={mod.id}
                    className="rounded-[5px] border border-[var(--border-soft)] bg-[var(--bg-page)] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 flex-1 items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => onCompleteModule(mod.lessons.map((l) => l.id))}
                          aria-label={mod.title}
                          className="mt-0.5 shrink-0 cursor-pointer text-[var(--text-muted)] transition-colors hover:text-[var(--accent-olive)]"
                        >
                          {modAllDone ? (
                            <CheckCircle2 className="h-5 w-5 text-[var(--accent-olive)]" />
                          ) : (
                            <Circle className="h-5 w-5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleModule(mod.id)}
                          aria-expanded={isOpen}
                          className="min-w-0 flex-1 cursor-pointer text-left"
                        >
                          <h3 className="text-xs font-bold leading-snug text-[var(--text-ink)]">
                            {mod.title}
                          </h3>
                          <p className="mt-1 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                            {mod.theme ? `${getThemeLabel(mod.theme, lang, true)} · ` : ''}
                            {modCompletedCount}/{mod.lessons.length} {t.carousel.lessons}
                          </p>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        aria-label={mod.title}
                        className="shrink-0 cursor-pointer p-1 text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                      >
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    {isOpen && (
                      <ul className="mt-3 space-y-2 border-t border-[var(--border-main)] pt-3">
                        {mod.lessons.map((lesson) => {
                          const isCurrent = lesson.id === activeLesson.id;
                          const done = completedSet.has(lesson.id);

                          return (
                            <li key={lesson.id} className="flex items-start gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  if (isCurrent && !done) {
                                    triggerLessonCompletionCountdown();
                                    return;
                                  }
                                  if (isCurrent && done) {
                                    setCountdownOpen(false);
                                    setCountdownPaused(false);
                                    setElapsedMs(0);
                                  }
                                  onToggleLessonComplete(lesson.id);
                                }}
                                aria-label={`${lesson.code} ${lesson.title}`}
                                className="mt-0.5 shrink-0 cursor-pointer text-[var(--text-muted)] hover:text-[var(--accent-olive)]"
                              >
                                {done ? (
                                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-olive)]" />
                                ) : (
                                  <Circle
                                    className={`h-4 w-4 ${
                                      isCurrent
                                        ? 'text-[var(--accent-crimson)]'
                                        : 'text-[var(--text-muted)]/60'
                                    }`}
                                  />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => onSelectLesson(lesson.id)}
                                className={`min-w-0 flex-1 cursor-pointer text-left text-xs leading-snug transition-colors ${
                                  isCurrent
                                    ? 'font-bold text-[var(--accent-gold-text)]'
                                    : done
                                    ? 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                                    : 'text-[var(--text-body)] hover:text-[var(--text-heading)]'
                                }`}
                              >
                                <span className="block">
                                  {lesson.code} {lesson.title}
                                </span>
                                <span className="mt-0.5 block text-[11px] text-[var(--text-muted)]">
                                  {lesson.speakerDisplay} · {lesson.durationLabel}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={triggerLessonCompletionCountdown}
              className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[5px] bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
            >
              <span>
                {nextLesson ? t.classroomView.completeAndNext : t.classroomView.completeFinal}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
