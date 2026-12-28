import type { PersistedState, Rating } from '../types/assessment';
import { QUESTIONS } from '../data/assessment';
import { isMaturityLevel } from '../utils/maturity';

export const STORAGE_KEY = 'pharma-evolve-assessment-v2';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function isRating(value: unknown): value is Rating {
  return value === 'na' || isMaturityLevel(value);
}

export function readPersistedState(value: unknown): PersistedState | null {
  if (!isRecord(value)) return null;
  if (
    (value.language !== 'en' && value.language !== 'id') ||
    typeof value.isDark !== 'boolean' ||
    (value.assessmentType !== 'quick' && value.assessmentType !== 'detailed') ||
    typeof value.company !== 'string' ||
    typeof value.assessor !== 'string' ||
    !isMaturityLevel(value.targetLevel) ||
    (value.screen !== 'home' && value.screen !== 'questions' && value.screen !== 'results' && value.screen !== 'complete') ||
    typeof value.questionIndex !== 'number' ||
    !Number.isInteger(value.questionIndex) ||
    value.questionIndex < 0 ||
    value.questionIndex >= QUESTIONS.length ||
    !isRecord(value.answers) ||
    !Array.isArray(value.flagged) ||
    !value.flagged.every((index) => typeof index === 'number' && Number.isInteger(index) && index >= 0 && index < QUESTIONS.length) ||
    !isRecord(value.notes) ||
    !Array.isArray(value.history) ||
    !value.history.every((entry) => typeof entry === 'string') ||
    !Array.isArray(value.completedActions) ||
    !value.completedActions.every((entry) => typeof entry === 'string')
  ) {
    return null;
  }

  const answers: Record<number, Rating> = {};
  for (const [index, level] of Object.entries(value.answers)) {
    if (!/^\d+$/.test(index) || Number(index) >= QUESTIONS.length || !isRating(level)) return null;
    answers[Number(index)] = level;
  }

  const notes: Record<number, string> = {};
  for (const [index, note] of Object.entries(value.notes)) {
    if (!/^\d+$/.test(index) || Number(index) >= QUESTIONS.length || typeof note !== 'string') return null;
    notes[Number(index)] = note;
  }

  return {
    language: value.language,
    isDark: value.isDark,
    assessmentType: value.assessmentType,
    company: value.company,
    assessor: value.assessor,
    targetLevel: value.targetLevel,
    screen: value.screen,
    questionIndex: value.questionIndex,
    answers,
    flagged: value.flagged,
    notes,
    history: value.history,
    completedActions: value.completedActions,
  };
}
