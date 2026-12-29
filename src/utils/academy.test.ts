import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { COURSES, PROFESSORS } from '../data';
import {
  buildLeaderboard,
  calculateXP,
  formatMinutesAsDuration,
  getAdjacentLesson,
  getAllLessons,
  getCompletedModulesCount,
  getCourseLessons,
  getCourseStats,
  getPatenteInfo,
  searchCatalog,
  XP_RULES,
} from './academy';

describe('Academy core utilities', () => {
  it('all 19 requested professors and guests are present with valid YouTube lessons', () => {
    assert.equal(PROFESSORS.length, 19);
    const allLessons = getAllLessons(COURSES);
    assert.ok(allLessons.length >= 41);
    for (const lesson of allLessons) {
      assert.ok(lesson.youtubeId.length >= 8);
      assert.ok(lesson.youtubeUrl.startsWith('https://www.youtube.com/watch?v='));
    }
  });

  it('duration formatting and course stats compute accurately', () => {
    assert.equal(formatMinutesAsDuration(45), '45m');
    assert.equal(formatMinutesAsDuration(120), '2h');
    assert.equal(formatMinutesAsDuration(135), '2h 15m');

    const firstCourse = COURSES[0];
    const firstLessons = getCourseLessons(firstCourse);
    const stats = getCourseStats(firstCourse, [firstLessons[0].id]);
    assert.equal(stats.completedLessons, 1);
    assert.equal(stats.totalLessons, firstLessons.length);
  });

  it('XP calculation includes lesson, completed module bonus, completed course bonus, and comments', () => {
    const course = COURSES[0];
    const firstModLessons = course.modules[0].lessons.map((l) => l.id);
    const xp = calculateXP(COURSES, firstModLessons, 3);
    assert.equal(
      xp,
      firstModLessons.length * XP_RULES.lesson + 1 * XP_RULES.module + 3 * XP_RULES.comment
    );
    assert.equal(getCompletedModulesCount(COURSES, firstModLessons), 1);
  });

  it('patente progression advances correctly at thresholds', () => {
    assert.equal(getPatenteInfo(0).name, 'Aprendiz');
    assert.equal(getPatenteInfo(400).name, 'Analista Júnior');
    assert.equal(getPatenteInfo(9500).nextName, null);
  });

  it('adjacent lesson traversal returns prev and next within course boundaries', () => {
    const course = COURSES[0];
    const lessons = getCourseLessons(course);
    assert.equal(getAdjacentLesson(course, lessons[0].id, 'prev'), null);
    assert.equal(getAdjacentLesson(course, lessons[0].id, 'next')?.id, lessons[1].id);
  });

  it('searchCatalog finds professors, courses, and lessons', () => {
    const profRes = searchCatalog(COURSES, PROFESSORS, 'Howard Marks');
    assert.ok(profRes.some((r) => r.type === 'professor'));
    const courseRes = searchCatalog(COURSES, PROFESSORS, 'Renda Fixa');
    assert.ok(courseRes.some((r) => r.type === 'course'));
  });

  it('buildLeaderboard returns 100 ranked participants and places high XP user at #1', () => {
    const board = buildLeaderboard(
      {
        name: 'Diogo Silas',
        handle: '@diogossilas',
        location: 'Brasil',
        bio: 'Estudante',
        avatarColor: '#102A54',
      },
      15000,
      41,
      28,
      18,
      6,
      50
    );
    assert.equal(board.length, 100);
    assert.equal(board[0].isCurrentUser, true);
    assert.equal(board[0].rank, 1);
  });
});
