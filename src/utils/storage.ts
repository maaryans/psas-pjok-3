import { QUESTION_BANK } from '../data/questions';
import {
  GradedQuestionResult,
  Question,
  QuizAttempt,
  StudentAnswerValue,
  StudentProgress,
} from '../types/mpi';

const STORAGE_KEY = 'mpi_pjok3_pagebarang01_v1';

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  requirementText: string;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'badge-lokomotor',
    title: 'Pelari Ceria',
    description: 'Menuntaskan seluruh materi & refleksi Bab 1 (Gerak Lokomotor).',
    requirementText: 'Selesaikan Subbab 1.1 & 1.2',
  },
  {
    id: 'badge-nonlokomotor',
    title: 'Pesilat Lentur',
    description: 'Menuntaskan seluruh materi Bab 2 (Gerak Nonlokomotor).',
    requirementText: 'Selesaikan Subbab 2.1, 2.2 & 2.3',
  },
  {
    id: 'badge-manipulatif',
    title: 'Bintang Bola',
    description: 'Menuntaskan seluruh materi Bab 3 (Gerak Manipulatif).',
    requirementText: 'Selesaikan Subbab 3.1 & 3.2',
  },
  {
    id: 'badge-senam',
    title: 'Juara Keseimbangan',
    description: 'Menuntaskan seluruh materi Bab 4 (Gerak Dominan Senam).',
    requirementText: 'Selesaikan Subbab 4.1 & 4.2',
  },
  {
    id: 'badge-lab',
    title: 'Peneliti Gerak',
    description: 'Mencoba seluruh simulasi di Lab Gerak Virtual (Bab 1–4).',
    requirementText: 'Jelajahi 4 Lab Virtual',
  },
  {
    id: 'badge-uas',
    title: 'Pejuang UAS 54',
    description: 'Menyelesaikan Simulasi Evaluasi UAS 54 Soal dengan nilai minimal 75.',
    requirementText: 'Nilai UAS >= 75',
  },
];

export const DEFAULT_PROGRESS: StudentProgress = {
  studentName: 'Siswa Kelas 3',
  completedMaterials: [],
  completedLabs: [],
  completedVideos: [],
  completedFlowcharts: [],
  reflections: {},
  reflectionNotes: {},
  quizAttempts: [],
  gameHighScoreSort: 0,
  gameHighScoreArcade: 0,
  xp: 0,
  unlockedBadges: [],
  leaderboard: [],
  accessibility: {
    theme: 'light',
    fontSize: 'normal',
    highContrast: false,
    ttsEnabled: true,
  },
};

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      accessibility: {
        ...DEFAULT_PROGRESS.accessibility,
        ...(parsed.accessibility || {}),
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetProgress(): StudentProgress {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_PROGRESS;
}

export function computeBadges(progress: StudentProgress): string[] {
  const badges = new Set<string>(progress.unlockedBadges);
  const done = new Set(progress.completedMaterials);

  if (done.has('IKTP 1.1.1') && done.has('IKTP 1.2.1')) badges.add('badge-lokomotor');
  if (done.has('IKTP 2.1.1') && done.has('IKTP 2.2.1') && done.has('IKTP 2.3.1'))
    badges.add('badge-nonlokomotor');
  if (done.has('IKTP 3.1.1') && done.has('IKTP 3.2.1')) badges.add('badge-manipulatif');
  if (done.has('IKTP 4.1.1') && done.has('IKTP 4.2.1')) badges.add('badge-senam');
  if (progress.completedLabs.length >= 4) badges.add('badge-lab');
  if (progress.quizAttempts.some((a) => a.mode === 'evaluasi' && a.normalizedScore >= 75)) {
    badges.add('badge-uas');
  }
  return Array.from(badges);
}

export function gradeQuestion(
  question: Question,
  answer: StudentAnswerValue | undefined
): GradedQuestionResult {
  if (answer === undefined || answer === null || answer === '') {
    return {
      questionId: question.id,
      iktpCode: question.iktpCode,
      babId: question.babId,
      type: question.type,
      cognitiveLevel: question.cognitiveLevel,
      earnedScore: 0,
      maxScore: question.maxScore,
      isFullCorrect: false,
      isPartial: false,
      studentAnswer: answer,
    };
  }

  let earnedScore = 0;

  if (question.type === 'single_choice' || question.type === 'true_false') {
    if (typeof answer === 'string' && answer === question.correctAnswer) {
      earnedScore = question.maxScore;
    }
  } else if (question.type === 'complex_choice') {
    const selected = Array.isArray(answer) ? answer : [];
    const expected = Array.isArray(question.correctAnswer) ? question.correctAnswer : [];
    if (expected.length > 0) {
      const correctPicked = selected.filter((item) => expected.includes(item)).length;
      const wrongPicked = selected.filter((item) => !expected.includes(item)).length;
      // Partial credit formula: (correct - wrong) / totalExpected * maxScore, clamped [0, maxScore]
      const ratio = Math.max(0, (correctPicked - wrongPicked) / expected.length);
      earnedScore = Math.round(ratio * question.maxScore * 10) / 10;
      if (correctPicked === expected.length && wrongPicked === 0) {
        earnedScore = question.maxScore;
      }
    }
  } else if (question.type === 'matching') {
    const mapAnswer =
      typeof answer === 'object' && !Array.isArray(answer) ? answer : {};
    const expectedMap =
      typeof question.correctAnswer === 'object' && !Array.isArray(question.correctAnswer)
        ? question.correctAnswer
        : {};
    let pairsRight = 0;
    for (const [key, val] of Object.entries(expectedMap)) {
      if (mapAnswer[key] === val) {
        pairsRight += 1;
      }
    }
    earnedScore = Math.min(question.maxScore, pairsRight);
  } else if (question.type === 'short_answer') {
    const normalized = String(answer).trim().toLowerCase().replace(/\s+/g, ' ');
    const accepted = (question.acceptedShortAnswers || [String(question.correctAnswer)]).map((s) =>
      s.trim().toLowerCase()
    );
    if (accepted.includes(normalized)) {
      earnedScore = question.maxScore;
    }
  }

  const isFullCorrect = earnedScore >= question.maxScore;
  const isPartial = earnedScore > 0 && earnedScore < question.maxScore;

  return {
    questionId: question.id,
    iktpCode: question.iktpCode,
    babId: question.babId,
    type: question.type,
    cognitiveLevel: question.cognitiveLevel,
    earnedScore,
    maxScore: question.maxScore,
    isFullCorrect,
    isPartial,
    studentAnswer: answer,
  };
}

export function buildQuizAttempt(
  mode: 'latihan' | 'adaptif' | 'evaluasi',
  questions: Question[],
  answers: Record<string, StudentAnswerValue>,
  durationSec: number
): QuizAttempt {
  const results = questions.map((q) => gradeQuestion(q, answers[q.id]));
  const rawScore = Math.round(results.reduce((sum, r) => sum + r.earnedScore, 0) * 10) / 10;
  const maxRawScore = results.reduce((sum, r) => sum + r.maxScore, 0);
  const normalizedScore = maxRawScore > 0 ? Math.round((rawScore / maxRawScore) * 100) : 0;
  const answeredCount = questions.filter((q) => {
    const a = answers[q.id];
    if (a === undefined || a === '') return false;
    if (Array.isArray(a)) return a.length > 0;
    if (typeof a === 'object') return Object.values(a).some(Boolean);
    return true;
  }).length;

  return {
    id: `attempt-${Date.now()}`,
    mode,
    timestamp: new Date().toISOString(),
    durationSec,
    rawScore,
    maxRawScore,
    normalizedScore,
    totalQuestions: questions.length,
    answeredCount,
    results,
  };
}

export function getMasteryByIKTP(attempts: QuizAttempt[]): Record<string, number> {
  const tally: Record<string, { earned: number; max: number }> = {};
  for (const attempt of attempts) {
    for (const r of attempt.results) {
      if (!tally[r.iktpCode]) {
        tally[r.iktpCode] = { earned: 0, max: 0 };
      }
      tally[r.iktpCode].earned += r.earnedScore;
      tally[r.iktpCode].max += r.maxScore;
    }
  }
  const mastery: Record<string, number> = {};
  for (const [iktp, stats] of Object.entries(tally)) {
    mastery[iktp] = stats.max > 0 ? Math.round((stats.earned / stats.max) * 100) : 0;
  }
  return mastery;
}

export function selectAdaptiveQuestions(attempts: QuizAttempt[], count = 12): Question[] {
  const mastery = getMasteryByIKTP(attempts);
  // Prioritize IKTPs with no attempts yet or lowest mastery score
  const scored = QUESTION_BANK.map((q) => {
    const m = mastery[q.iktpCode];
    const priority = m === undefined ? 50 : 100 - m;
    return { q, priority };
  });
  scored.sort((a, b) => b.priority - a.priority);
  // Take top pool and pick balanced subset
  return scored.slice(0, count).map((item) => item.q);
}

export function speakIndonesian(text: string, enabled: boolean): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors on unsupported browsers
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}
