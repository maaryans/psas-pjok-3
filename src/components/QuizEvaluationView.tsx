import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { BABS } from '../data/curriculum';
import { QUESTION_BANK, QUESTION_DISTRIBUTION_SUMMARY } from '../data/questions';
import {
  Question,
  QuizAttempt,
  StudentAnswerValue,
  StudentProgress,
} from '../types/mpi';
import {
  buildQuizAttempt,
  gradeQuestion,
  selectAdaptiveQuestions,
  speakIndonesian,
} from '../utils/storage';

interface QuizEvaluationViewProps {
  progress: StudentProgress;
  onSaveAttempt: (attempt: QuizAttempt) => void;
  onNavigateToLearn: (babId: string) => void;
}

type SessionMode = 'menu' | 'running' | 'review';

const TYPE_LABELS: Record<Question['type'], string> = {
  single_choice: 'Pilihan Ganda Tunggal',
  complex_choice: 'Pilihan Ganda Kompleks',
  true_false: 'Benar / Salah',
  matching: 'Menjodohkan',
  short_answer: 'Isian Singkat',
};

function formatTimeMMSS(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const QuizEvaluationView: React.FC<QuizEvaluationViewProps> = ({
  progress,
  onSaveAttempt,
  onNavigateToLearn,
}) => {
  const [sessionMode, setSessionMode] = useState<SessionMode>('menu');
  const [quizKind, setQuizKind] = useState<'latihan' | 'adaptif' | 'evaluasi'>('evaluasi');
  const [practiceBabFilter, setPracticeBabFilter] = useState<string>('all');

  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, StudentAnswerValue>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [checkedPracticeIds, setCheckedPracticeIds] = useState<string[]>([]);

  const [secondsLeft, setSecondsLeft] = useState<number>(54 * 60);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState<boolean>(false);
  const [lastAttempt, setLastAttempt] = useState<QuizAttempt | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  const currentQuestion = activeQuestions[currentIdx];

  // Countdown & elapsed timer
  useEffect(() => {
    if (sessionMode !== 'running') return;
    const timer = window.setInterval(() => {
      setElapsedSec((e) => e + 1);
      if (quizKind === 'evaluasi') {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sessionMode, quizKind]);

  // Auto-submit when timer hits 0 in evaluation mode
  useEffect(() => {
    if (sessionMode === 'running' && quizKind === 'evaluasi' && secondsLeft === 0) {
      finishSession();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, sessionMode, quizKind]);

  const startSession = (kind: 'latihan' | 'adaptif' | 'evaluasi') => {
    let qs: Question[] = [];
    if (kind === 'evaluasi') {
      qs = QUESTION_BANK;
    } else if (kind === 'adaptif') {
      qs = selectAdaptiveQuestions(progress.quizAttempts, 12);
    } else {
      qs =
        practiceBabFilter === 'all'
          ? QUESTION_BANK.slice(0, 18)
          : QUESTION_BANK.filter((q) => q.babId === practiceBabFilter);
    }

    setQuizKind(kind);
    setActiveQuestions(qs);
    setCurrentIdx(0);
    setAnswers({});
    setFlaggedIds([]);
    setCheckedPracticeIds([]);
    setSecondsLeft(54 * 60);
    setElapsedSec(0);
    setConfirmSubmitOpen(false);
    setLastAttempt(null);
    setReviewFilter('all');
    setSessionMode('running');
  };

  const finishSession = () => {
    const attempt = buildQuizAttempt(quizKind, activeQuestions, answers, elapsedSec);
    setLastAttempt(attempt);
    setConfirmSubmitOpen(false);
    setSessionMode('review');
    onSaveAttempt(attempt);
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const isAnswered = (q: Question): boolean => {
    const val = answers[q.id];
    if (val === undefined || val === '') return false;
    if (Array.isArray(val)) return val.length > 0;
    if (typeof val === 'object') return Object.values(val).some(Boolean);
    return true;
  };

  const answeredCount = useMemo(
    () => activeQuestions.filter((q) => isAnswered(q)).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeQuestions, answers]
  );

  // =========================================================================
  // MENU MODE
  // =========================================================================
  if (sessionMode === 'menu') {
    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Kuis Adaptif &amp; Evaluasi Ulangan Akhir Semester
          </h1>
          <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Pilih Mode Latihan untuk belajar dengan pembahasan langsung, atau Mode Evaluasi UAS 54 Soal (54 Menit) untuk menguji kesiapanmu menghadapi ulangan sebenarnya.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Card 1: Evaluasi UAS 54 Soal */}
          <article className="a11y-card flex flex-col justify-between rounded-2xl border border-sky-200 bg-white p-6 dark:border-sky-900 dark:bg-slate-900">
            <div>
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                Simulasi Ujian Resmi · 54 Menit
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-white">
                Evaluasi UAS 54 Soal
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Seluruh 54 butir soal lengkap (18 PG Tunggal, 9 PG Kompleks, 9 Benar/Salah, 9 Menjodohkan, 9 Isian Singkat) tersebar merata ke 9 IKTP.
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Total poin mentah {QUESTION_DISTRIBUTION_SUMMARY.maxRawScore} dinormalisasi ke skala 0–100. Pembahasan tampil setelah dikumpulkan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => startSession('evaluasi')}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              <Play className="h-4 w-4" />
              <span>Mulai UAS 54 Soal</span>
            </button>
          </article>

          {/* Card 2: Latihan Adaptif */}
          <article className="a11y-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                Rekomendasi Pintar · 12 Soal
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-white">
                Kuis Latihan Adaptif
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Sistem memilihkan 12 soal dari IKTP yang belum dikuasai atau nilainya paling rendah berdasarkan riwayat belajarmu.
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Tanpa batas waktu · Bisa langsung cek pembahasan di setiap soal!
              </p>
            </div>
            <button
              type="button"
              onClick={() => startSession('adaptif')}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Sparkles className="h-4 w-4" />
              <span>Mulai Latihan Adaptif</span>
            </button>
          </article>

          {/* Card 3: Latihan Per Bab */}
          <article className="a11y-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                Umpan Balik Langsung · Fokus Bab
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-white">
                Mode Latihan Per Bab
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Pilih Bab tertentu untuk berlatih soal dengan tombol “Cek Jawaban &amp; Pembahasan” di setiap nomor.
              </p>
              <div className="mt-3">
                <label htmlFor="bab-practice-select" className="mb-1 block text-xs font-medium">
                  Pilih Bab Latihan:
                </label>
                <select
                  id="bab-practice-select"
                  value={practiceBabFilter}
                  onChange={(e) => setPracticeBabFilter(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="all">Campuran Semua Bab (18 Soal)</option>
                  {BABS.map((b) => (
                    <option key={b.id} value={b.id}>
                      Bab {b.number}: {b.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={() => startSession('latihan')}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <HelpCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span>Mulai Latihan Bab</span>
            </button>
          </article>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RUNNING SESSION MODE
  // =========================================================================
  if (sessionMode === 'running' && currentQuestion) {
    const currentAnswer = answers[currentQuestion.id];
    const isFlagged = flaggedIds.includes(currentQuestion.id);
    const isPracticeChecked =
      quizKind !== 'evaluasi' && checkedPracticeIds.includes(currentQuestion.id);
    const practiceResult = isPracticeChecked
      ? gradeQuestion(currentQuestion, currentAnswer)
      : null;

    // Combine matching options + distractors in deterministic order
    const matchingChoices = currentQuestion.matchingPairs
      ? [
          ...currentQuestion.matchingPairs.map((p) => p.right),
          ...(currentQuestion.matchingDistractors || []),
        ].sort()
      : [];

    return (
      <div className="space-y-5">
        {/* Session Status Header */}
        <div className="a11y-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {quizKind === 'evaluasi'
                ? 'Evaluasi UAS 54 Soal'
                : quizKind === 'adaptif'
                ? 'Kuis Latihan Adaptif'
                : 'Mode Latihan Per Bab'}
            </p>
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Soal {currentIdx + 1} dari {activeQuestions.length} · Terjawab {answeredCount}/
              {activeQuestions.length}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {quizKind === 'evaluasi' && (
              <div
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono-tabular text-sm font-bold ${
                  secondsLeft <= 300
                    ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                    : 'border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                }`}
                aria-label="Sisa waktu ujian"
              >
                <Clock className="h-4 w-4" />
                <span>{formatTimeMMSS(secondsLeft)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="min-h-[40px] rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              Selesai &amp; Kumpulkan
            </button>
          </div>
        </div>

        {/* Split Layout: Question Area + Number Navigator */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Question Card */}
          <div className="a11y-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-4">
              {/* Unboxed Metadata Line */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>
                  {TYPE_LABELS[currentQuestion.type]} · {currentQuestion.iktpCode} ·{' '}
                  {currentQuestion.cognitiveLevel} · Kesulitan: {currentQuestion.difficulty} ·{' '}
                  Maks {currentQuestion.maxScore} poin
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      speakIndonesian(
                        currentQuestion.prompt,
                        progress.accessibility.ttsEnabled
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Bacakan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleFlag(currentQuestion.id)}
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium ${
                      isFlagged
                        ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                        : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" />
                    <span>{isFlagged ? 'Ditandai Ragu' : 'Tandai Ragu'}</span>
                  </button>
                </div>
              </div>

              {/* Prompt */}
              <h2 className="font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl dark:text-white">
                {currentQuestion.prompt}
              </h2>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Indikator: {currentQuestion.indicator} · Referensi: {currentQuestion.sourceRef}
              </p>

              {/* INPUT WIDGETS PER QUESTION TYPE */}
              {(currentQuestion.type === 'single_choice' ||
                currentQuestion.type === 'true_false') && (
                <div className="space-y-2.5 pt-2">
                  {(currentQuestion.options || []).map((opt, idx) => {
                    const selected = currentAnswer === opt;
                    const prefix =
                      currentQuestion.type === 'single_choice'
                        ? `${String.fromCharCode(65 + idx)}. `
                        : '';
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt }))
                        }
                        className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                          selected
                            ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100'
                            : 'border-slate-200 text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                            selected
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {selected ? '✓' : ''}
                        </span>
                        <span>
                          {prefix}
                          {opt}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQuestion.type === 'complex_choice' && (
                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                    Pilih lebih dari satu jawaban yang benar (Aturan: {currentQuestion.scoringRule})
                  </p>
                  {(currentQuestion.options || []).map((opt) => {
                    const arr = Array.isArray(currentAnswer) ? currentAnswer : [];
                    const checked = arr.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          const next = checked
                            ? arr.filter((x) => x !== opt)
                            : [...arr, opt];
                          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: next }));
                        }}
                        className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                          checked
                            ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100'
                            : 'border-slate-200 text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs ${
                            checked
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {checked ? '✓' : ''}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQuestion.type === 'matching' && currentQuestion.matchingPairs && (
                <div className="space-y-3 pt-2">
                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                    Pilih pasangan yang tepat di sebelah kanan untuk setiap pernyataan kiri (1 poin per pasangan benar).
                  </p>
                  {currentQuestion.matchingPairs.map((pair) => {
                    const mapVal =
                      typeof currentAnswer === 'object' && !Array.isArray(currentAnswer)
                        ? currentAnswer
                        : {};
                    return (
                      <div
                        key={pair.id}
                        className="grid items-center gap-3 rounded-xl border border-slate-200 p-3 sm:grid-cols-2 dark:border-slate-700"
                      >
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {pair.left}
                        </span>
                        <select
                          aria-label={`Pasangan untuk ${pair.left}`}
                          value={mapVal[pair.id] || ''}
                          onChange={(e) => {
                            const updated = { ...mapVal, [pair.id]: e.target.value };
                            setAnswers((prev) => ({
                              ...prev,
                              [currentQuestion.id]: updated,
                            }));
                          }}
                          className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                        >
                          <option value="">-- Pilih pasangan --</option>
                          {matchingChoices.map((choice) => (
                            <option key={choice} value={choice}>
                              {choice}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  })}
                </div>
              )}

              {currentQuestion.type === 'short_answer' && (
                <div className="space-y-2 pt-2">
                  <label
                    htmlFor="short-answer-input"
                    className="block text-xs font-semibold text-sky-700 dark:text-sky-300"
                  >
                    Ketik jawaban singkatmu di bawah ini:
                  </label>
                  <input
                    id="short-answer-input"
                    type="text"
                    value={typeof currentAnswer === 'string' ? currentAnswer : ''}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.id]: e.target.value,
                      }))
                    }
                    placeholder="Tuliskan jawaban singkat..."
                    className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              )}

              {/* Practice Mode Instant Feedback */}
              {quizKind !== 'evaluasi' && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCheckedPracticeIds((prev) =>
                        prev.includes(currentQuestion.id)
                          ? prev
                          : [...prev, currentQuestion.id]
                      )
                    }
                    className="min-h-[40px] rounded-lg border border-sky-600 px-4 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-50 dark:border-sky-400 dark:text-sky-300 dark:hover:bg-sky-950/40"
                  >
                    Cek Jawaban &amp; Pembahasan
                  </button>

                  {practiceResult && (
                    <div
                      className={`mt-3 rounded-xl border p-4 text-xs leading-relaxed ${
                        practiceResult.isFullCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : practiceResult.isPartial
                          ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                          : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                      }`}
                    >
                      <p className="font-bold">
                        {practiceResult.isFullCorrect
                          ? `✓ Benar Sempurna (${practiceResult.earnedScore}/${practiceResult.maxScore} poin)`
                          : practiceResult.isPartial
                          ? `▲ Benar Sebagian (${practiceResult.earnedScore}/${practiceResult.maxScore} poin)`
                          : `✕ Belum Tepat (0/${practiceResult.maxScore} poin)`}
                      </p>
                      <p className="mt-1">
                        {practiceResult.isFullCorrect
                          ? currentQuestion.feedbackCorrect
                          : currentQuestion.feedbackIncorrect}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Prev / Next Controls */}
            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="min-h-[42px] rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
              >
                ← Sebelumnya
              </button>

              {currentIdx < activeQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIdx((i) => Math.min(activeQuestions.length - 1, i + 1))
                  }
                  className="min-h-[42px] rounded-xl bg-sky-600 px-5 py-2 text-xs font-semibold text-white hover:bg-sky-700"
                >
                  Berikutnya →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(true)}
                  className="min-h-[42px] rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Kumpulkan Jawaban
                </button>
              )}
            </div>
          </div>

          {/* Question Navigator Panel */}
          <aside className="a11y-card rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Navigasi Nomor Soal
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Klik nomor untuk melompat langsung.
            </p>

            <div className="mt-4 grid grid-cols-6 gap-2">
              {activeQuestions.map((q, idx) => {
                const answered = isAnswered(q);
                const flagged = flaggedIds.includes(q.id);
                const isCurrent = idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`font-mono-tabular h-9 rounded-lg border text-xs font-bold transition-colors ${
                      isCurrent
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : flagged
                        ? 'border-amber-500 bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                        : answered
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <p>■ Biru: Soal aktif sekarang</p>
              <p>■ Hijau: Sudah dijawab</p>
              <p>■ Kuning: Ditandai ragu-ragu</p>
            </div>
          </aside>
        </div>

        {/* Custom Confirmation Modal (no window.confirm) */}
        {confirmSubmitOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Konfirmasi pengumpulan jawaban"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          >
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Kumpulkan Jawaban Sekarang?
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Kamu telah menjawab{' '}
                <strong className="font-mono-tabular">
                  {answeredCount} dari {activeQuestions.length}
                </strong>{' '}
                soal.
                {answeredCount < activeQuestions.length &&
                  ' Masih ada soal yang belum diisi.'}
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(false)}
                  className="min-h-[40px] rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cek Lagi
                </button>
                <button
                  type="button"
                  onClick={finishSession}
                  className="min-h-[40px] rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Ya, Kumpulkan
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // REVIEW / RESULT MODE
  // =========================================================================
  if (sessionMode === 'review' && lastAttempt) {
    const passed = lastAttempt.normalizedScore >= 75;
    const filteredResults =
      reviewFilter === 'wrong'
        ? lastAttempt.results.filter((r) => !r.isFullCorrect)
        : lastAttempt.results;

    return (
      <div className="space-y-6">
        <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Hasil {lastAttempt.mode === 'evaluasi' ? 'Evaluasi UAS 54 Soal' : 'Latihan'} · Durasi{' '}
                {formatTimeMMSS(lastAttempt.durationSec)}
              </p>
              <h1 className="font-display mt-1 text-3xl font-bold text-slate-900 dark:text-white">
                Nilai Akhir: <span className="font-mono-tabular">{lastAttempt.normalizedScore}</span> / 100
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Skor mentah: <strong className="font-mono-tabular">{lastAttempt.rawScore}</strong> dari{' '}
                <strong className="font-mono-tabular">{lastAttempt.maxRawScore}</strong> poin ·{' '}
                {passed
                  ? '✓ Tuntas! Pertahankan prestasimu atau coba tantangan pengayaan.'
                  : '▲ Perlu Penguatan: Pelajari kembali IKTP yang masih keliru pada daftar pembahasan di bawah.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSessionMode('menu')}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Kembali ke Menu Ujian</span>
              </button>
            </div>
          </div>
        </section>

        {/* Detailed Question-by-Question Review */}
        <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Pembahasan Lengkap Setiap Soal
            </h2>
            <div className="flex gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  reviewFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Semua ({lastAttempt.results.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  reviewFilter === 'wrong'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Perlu Perbaikan ({lastAttempt.results.filter((r) => !r.isFullCorrect).length})
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {filteredResults.map((res) => {
              const q = activeQuestions.find((item) => item.id === res.questionId);
              if (!q) return null;
              const correctDisplay =
                typeof q.correctAnswer === 'string'
                  ? q.correctAnswer
                  : Array.isArray(q.correctAnswer)
                  ? q.correctAnswer.join('; ')
                  : Object.entries(q.correctAnswer)
                      .map(([k, v]) => {
                        const pair = q.matchingPairs?.find((p) => p.id === k);
                        return `${pair?.left || k} → ${v}`;
                      })
                      .join(' | ');

              return (
                <div
                  key={res.questionId}
                  className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                      {q.id} · {TYPE_LABELS[q.type]} · {q.iktpCode} · {q.cognitiveLevel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        res.isFullCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : res.isPartial
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {res.isFullCorrect ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : res.isPartial ? (
                        <AlertTriangle className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                      <span>
                        Skor: {res.earnedScore} / {res.maxScore}
                      </span>
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                    {q.prompt}
                  </p>
                  <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
                    <strong>Kunci Jawaban:</strong> {correctDisplay}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <strong>Pembahasan:</strong>{' '}
                    {res.isFullCorrect ? q.feedbackCorrect : q.feedbackIncorrect}
                  </p>
                  {!res.isFullCorrect && (
                    <button
                      type="button"
                      onClick={() => onNavigateToLearn(q.babId)}
                      className="mt-2 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-400"
                    >
                      Pelajari ulang materi {q.iktpCode} →
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return null;
};
