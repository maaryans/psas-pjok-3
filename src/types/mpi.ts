export type AppTab =
  | 'beranda'
  | 'kurikulum'
  | 'materi'
  | 'lab'
  | 'game'
  | 'evaluasi'
  | 'analitik'
  | 'kredit';

export type QuestionType =
  | 'single_choice'
  | 'complex_choice'
  | 'true_false'
  | 'matching'
  | 'short_answer';

export type CognitiveLevel = 'C1' | 'C2' | 'C3' | 'C4';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export interface BabInfo {
  id: string;
  number: number;
  title: string;
  cpStatement: string;
  cpElements: {
    element: string;
    description: string;
  }[];
  profilPelajarPancasila: string[];
  imageUrl: string;
  accentColor: 'sky' | 'emerald' | 'amber' | 'indigo';
  sourcePages: string;
  missingPages: string;
}

export interface SubbabTP {
  id: string;
  babId: string;
  code: string;
  title: string;
  recommendedTpStatement: string;
  iktpCode: string;
  iktpStatement: string;
  isTpAssumed: boolean;
}

export interface IKTPTraceabilityRow {
  iktpCode: string;
  babTitle: string;
  tpTitle: string;
  iktpStatement: string;
  prerequisite: string;
  coreMaterial: string;
  contextExample: string;
  memahamiActivity: string;
  mengaplikasiActivity: string;
  merefleksiActivity: string;
  assessmentForm: string;
  questionIds: string[];
  successCriteria: string;
  remedialPlan: string;
  enrichmentPlan: string;
}

export interface UnitMaterial {
  iktpCode: string;
  babId: string;
  title: string;
  apersepsi: string;
  pemantikQuestion: string;
  learningGoal: string;
  prerequisite: string;
  sourceFacts: string[];
  pedagogicalEnrichment: string[];
  missingPageNotice: string;
  concreteExamples: {
    title: string;
    detail: string;
    numeracyOrLiteracyNote: string;
  }[];
  misconceptions: {
    myth: string;
    correction: string;
  }[];
  interactive4CTask: {
    title: string;
    instructions: string[];
    skillFocus: string;
  };
  reflectionChecklist: string[];
  summaryPoints: string[];
  remedialTip: string;
  enrichmentChallenge: string;
}

export interface FlowchartStep {
  id: string;
  stepNumber: number;
  title: string;
  cue: string;
  bodyPosition: string;
  safetyTip: string;
  commonError: string;
}

export interface BabFlowchart {
  babId: string;
  title: string;
  subtitle: string;
  steps: FlowchartStep[];
}

export interface VideoSlide {
  id: string;
  title: string;
  durationSec: number;
  visualScene: 'lokomotor' | 'nonlokomotor' | 'manipulatif' | 'senam';
  framePose: number;
  narration: string;
  keyTip: string;
}

export interface BabVideoLesson {
  babId: string;
  title: string;
  teacherNote: string;
  slides: VideoSlide[];
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface Question {
  id: string;
  number: number;
  babId: string;
  iktpCode: string;
  type: QuestionType;
  cognitiveLevel: CognitiveLevel;
  difficulty: DifficultyLevel;
  indicator: string;
  sourceRef: string;
  prompt: string;
  options?: string[];
  matchingPairs?: MatchingPair[];
  matchingDistractors?: string[];
  correctAnswer: string | string[] | Record<string, string>;
  acceptedShortAnswers?: string[];
  maxScore: number;
  scoringRule: string;
  feedbackCorrect: string;
  feedbackIncorrect: string;
}

export type StudentAnswerValue = string | string[] | Record<string, string>;

export interface GradedQuestionResult {
  questionId: string;
  iktpCode: string;
  babId: string;
  type: QuestionType;
  cognitiveLevel: CognitiveLevel;
  earnedScore: number;
  maxScore: number;
  isFullCorrect: boolean;
  isPartial: boolean;
  studentAnswer: StudentAnswerValue | undefined;
}

export interface QuizAttempt {
  id: string;
  mode: 'latihan' | 'adaptif' | 'evaluasi';
  timestamp: string;
  durationSec: number;
  rawScore: number;
  maxRawScore: number;
  normalizedScore: number;
  totalQuestions: number;
  answeredCount: number;
  results: GradedQuestionResult[];
}

export interface LeaderboardEntry {
  id: string;
  studentName: string;
  category: 'UAS 54 Soal' | 'Game Pilah Gerak' | 'Game Tangkap & Lompat';
  score: number;
  date: string;
}

export interface AccessibilitySettings {
  theme: 'light' | 'dark';
  fontSize: 'normal' | 'large' | 'xlarge';
  highContrast: boolean;
  ttsEnabled: boolean;
}

export interface StudentProgress {
  studentName: string;
  completedMaterials: string[];
  completedLabs: string[];
  completedVideos: string[];
  completedFlowcharts: string[];
  reflections: Record<string, Record<number, boolean>>;
  reflectionNotes: Record<string, string>;
  quizAttempts: QuizAttempt[];
  gameHighScoreSort: number;
  gameHighScoreArcade: number;
  xp: number;
  unlockedBadges: string[];
  leaderboard: LeaderboardEntry[];
  accessibility: AccessibilitySettings;
}
