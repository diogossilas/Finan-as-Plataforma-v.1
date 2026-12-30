import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Course, Language } from '../../types/academy';
import { getCourseStats } from '../../utils/academy';
import { UI_TEXT } from '../../i18n/translations';

interface CourseCardProps {
  course: Course;
  completedIds: string[];
  onSelect: (courseId: string) => void;
  lang: Language;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  completedIds,
  onSelect,
  lang,
}) => {
  const [imgError, setImgError] = useState(false);
  const stats = getCourseStats(course, completedIds);
  const t = UI_TEXT[lang];

  return (
    <button
      type="button"
      onClick={() => onSelect(course.id)}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[5px] border border-[var(--border-main)] bg-[var(--bg-surface)] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
    >
      {/* Panoramic Artwork Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-elevated)]">
        {!imgError ? (
          <img
            src={course.coverImage}
            alt={course.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full scale-[1.02] object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-elevated)] p-5 text-center">
            <span className="font-serif-display text-lg font-semibold text-[var(--text-heading)]">
              {course.shortTitle}
            </span>
          </div>
        )}
      </div>

      {/* Metadata Footer: Name, Rating, Lessons, Hours */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <h3 className="font-serif-display text-[17px] font-semibold leading-snug text-[var(--text-ink)] transition-colors group-hover:text-[var(--accent-gold)]">
          {course.title}
        </h3>

        <div className="mt-4 border-t border-[var(--border-soft)] pt-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs tabular-nums text-[var(--text-body)]">
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-gold-text)]">
              <Star
                className="h-3.5 w-3.5 fill-[var(--accent-gold)] text-[var(--accent-gold)]"
                aria-hidden="true"
              />
              {course.rating}
            </span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <span className="font-sans">
              {stats.totalLessons} {t.coursesSection.lessonsLabel}
            </span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <span>{stats.formattedDuration}</span>
          </div>

          {stats.completedLessons > 0 && (
            <div className="mt-2.5">
              <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-[var(--accent-olive)]">
                <span className="font-sans font-medium">{t.coursesSection.progress}</span>
                <span>{stats.progressPct}%</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-[5px] bg-[var(--bg-deep)]">
                <div
                  className="h-full bg-[var(--accent-olive)] transition-all duration-300"
                  style={{ width: `${stats.progressPct}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </button>
  );
};
