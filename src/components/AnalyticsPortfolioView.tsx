import React from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Download,
  Printer,
  RotateCcw,
  Trophy,
  Info,
} from 'lucide-react';
import { BABS, SUBBABS, TRACEABILITY_MATRIX } from '../data/curriculum';
import { AppTab, StudentProgress } from '../types/mpi';
import { BADGE_DEFINITIONS, getMasteryByIKTP } from '../utils/storage';

interface AnalyticsPortfolioViewProps {
  progress: StudentProgress;
  onResetProgress: () => void;
  onNavigate: (tab: AppTab, babId?: string) => void;
}

export const AnalyticsPortfolioView: React.FC<AnalyticsPortfolioViewProps> = ({
  progress,
  onResetProgress,
  onNavigate,
}) => {
  const masteryByIKTP = getMasteryByIKTP(progress.quizAttempts);

  const exportPortfolioJSON = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portofolio-pjok-${progress.studentName.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Compute cognitive level breakdown from all attempts
  const cogStats = (['C1', 'C2', 'C3', 'C4'] as const).map((lvl) => {
    let earned = 0;
    let max = 0;
    for (const att of progress.quizAttempts) {
      for (const r of att.results) {
        if (r.cognitiveLevel === lvl) {
          earned += r.earnedScore;
          max += r.maxScore;
        }
      }
    }
    return {
      level: lvl,
      pct: max > 0 ? Math.round((earned / max) * 100) : null,
      count: max,
    };
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Analitik Hasil Belajar, Portofolio &amp; Papan Skor
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Pantau penguasaan tiap IKTP, rekomendasi remedial/pengayaan, lencana, dan riwayat belajarmu.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <Printer className="h-4 w-4" />
            <span>Cetak Portofolio</span>
          </button>
          <button
            type="button"
            onClick={exportPortfolioJSON}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <Download className="h-4 w-4" />
            <span>Unduh Data (JSON)</span>
          </button>
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Progres Lokal</span>
          </button>
        </div>
      </div>

      {/* Penguasaan Per IKTP & Rekomendasi Remedial/Pengayaan */}
      <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Penguasaan 9 IKTP &amp; Rekomendasi Tindak Lanjut
          </h2>
        </div>

        <div className="mt-4 space-y-3">
          {SUBBABS.map((sub) => {
            const scorePct = masteryByIKTP[sub.iktpCode];
            const matrixRow = TRACEABILITY_MATRIX.find((m) => m.iktpCode === sub.iktpCode);
            const hasScore = scorePct !== undefined;
            const statusLabel = !hasScore
              ? 'Belum Diuji'
              : scorePct >= 75
              ? 'Tuntas (Siap Pengayaan)'
              : 'Perlu Remedial';

            return (
              <div
                key={sub.id}
                className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                      {sub.iktpCode} · {sub.code}
                    </span>
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {sub.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-bold ${
                        !hasScore
                          ? 'text-slate-500 dark:text-slate-400'
                          : scorePct >= 75
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {statusLabel}
                    </span>
                    <span className="font-mono-tabular text-sm font-bold text-slate-900 dark:text-white">
                      {hasScore ? `${scorePct}%` : '—'}
                    </span>
                  </div>
                </div>

                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full transition-all ${
                      !hasScore
                        ? 'bg-slate-300 dark:bg-slate-700'
                        : scorePct >= 75
                        ? 'bg-emerald-600'
                        : 'bg-amber-500'
                    }`}
                    style={{ width: `${hasScore ? scorePct : 0}%` }}
                  />
                </div>

                {matrixRow && (
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <span>
                      {hasScore && scorePct < 75
                        ? `Saran Remedial: ${matrixRow.remedialPlan}`
                        : hasScore && scorePct >= 75
                        ? `Saran Pengayaan: ${matrixRow.enrichmentPlan}`
                        : `Target: ${matrixRow.successCriteria}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('materi', sub.babId)}
                      className="font-semibold text-sky-700 hover:underline dark:text-sky-400 no-print"
                    >
                      Buka Materi →
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Level Kognitif + Lencana Gamifikasi */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Capaian Berdasarkan Level Kognitif (C1–C4)
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            C1 (Mengingat) · C2 (Memahami) · C3 (Menerapkan) · C4 (Menganalisis/HOTS)
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {cogStats.map((c) => (
              <div
                key={c.level}
                className="rounded-xl border border-slate-200 p-3 text-center dark:border-slate-800"
              >
                <p className="font-mono-tabular text-xs font-bold text-sky-700 dark:text-sky-300">
                  {c.level}
                </p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                  {c.pct !== null ? `${c.pct}%` : '—'}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Ringkasan Refleksi &amp; Aktivitas Bab
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
              {BABS.map((bab) => {
                const doneLab = progress.completedLabs.includes(bab.id);
                const doneVideo = progress.completedVideos.includes(bab.id);
                return (
                  <div
                    key={bab.id}
                    className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800/50"
                  >
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Bab {bab.number}
                    </p>
                    <p>
                      Lab: {doneLab ? '✓' : '—'} · Video: {doneVideo ? '✓' : '—'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Badges */}
        <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <Award className="h-5 w-5 text-amber-500" />
              <span>Lencana Pencapaian ({progress.unlockedBadges.length}/6)</span>
            </h2>
            <span className="font-mono-tabular text-sm font-bold text-sky-700 dark:text-sky-300">
              {progress.xp} XP
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {BADGE_DEFINITIONS.map((b) => {
              const unlocked = progress.unlockedBadges.includes(b.id);
              return (
                <div
                  key={b.id}
                  className={`rounded-xl border p-3 ${
                    unlocked
                      ? 'border-amber-300 bg-amber-50/50 dark:border-amber-800 dark:bg-amber-950/30'
                      : 'border-slate-200 opacity-65 dark:border-slate-800'
                  }`}
                >
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {unlocked ? '★ ' : '☆ '}
                    {b.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {b.description}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Syarat: {b.requirementText}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Riwayat Evaluasi & Papan Skor Lokal */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <BookOpen className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <span>Riwayat Latihan &amp; Evaluasi</span>
          </h2>
          {progress.quizAttempts.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Belum ada riwayat kuis atau evaluasi. Yuk mulai di menu Evaluasi UAS!
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700">
                    <th className="py-2 pr-3">Mode</th>
                    <th className="py-2 pr-3">Skor Mentah</th>
                    <th className="py-2 pr-3">Nilai (0–100)</th>
                    <th className="py-2">Tanggal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {progress.quizAttempts.slice(0, 8).map((att) => (
                    <tr key={att.id}>
                      <td className="py-2 pr-3 font-medium capitalize">{att.mode}</td>
                      <td className="font-mono-tabular py-2 pr-3">
                        {att.rawScore}/{att.maxRawScore}
                      </td>
                      <td className="font-mono-tabular py-2 pr-3 font-bold">
                        {att.normalizedScore}
                      </td>
                      <td className="py-2 text-slate-500 dark:text-slate-400">
                        {new Date(att.timestamp).toLocaleDateString('id-ID')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <Trophy className="h-5 w-5 text-amber-500" />
            <span>Papan Skor Lokal Perangkat</span>
          </h2>
          <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              Karena aplikasi berjalan statis tanpa server/akun (untuk GitHub Pages), papan skor hanya mencatat rekor terbaik pada browser perangkat ini.
            </span>
          </p>

          {progress.leaderboard.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Mainkan Game Edukasi atau selesaikan UAS 54 Soal untuk mencatat skormu di sini!
            </p>
          ) : (
            <div className="mt-4 space-y-2">
              {progress.leaderboard.slice(0, 8).map((entry, idx) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2 text-xs dark:border-slate-800"
                >
                  <div>
                    <span className="font-mono-tabular mr-2 font-bold text-sky-700 dark:text-sky-300">
                      #{idx + 1}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {entry.studentName}
                    </span>
                    <span className="ml-2 text-slate-500 dark:text-slate-400">
                      · {entry.category}
                    </span>
                  </div>
                  <span className="font-mono-tabular font-bold text-slate-900 dark:text-white">
                    {entry.score}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
