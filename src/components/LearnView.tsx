import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Lightbulb,
  Sparkles,
  Volume2,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';
import { BABS, SUBBABS, UNIT_MATERIALS } from '../data/curriculum';
import { QUESTION_BANK } from '../data/questions';
import { AppTab, StudentProgress } from '../types/mpi';
import { speakIndonesian } from '../utils/storage';

interface LearnViewProps {
  selectedBabId: string;
  onSelectBab: (babId: string) => void;
  progress: StudentProgress;
  onToggleMaterialComplete: (iktpCode: string) => void;
  onSaveReflection: (iktpCode: string, itemIdx: number, value: boolean) => void;
  onSaveReflectionNote: (iktpCode: string, note: string) => void;
  onNavigate: (tab: AppTab, babId?: string) => void;
}

export const LearnView: React.FC<LearnViewProps> = ({
  selectedBabId,
  onSelectBab,
  progress,
  onToggleMaterialComplete,
  onSaveReflection,
  onSaveReflectionNote,
  onNavigate,
}) => {
  const babSubbabs = SUBBABS.filter((s) => s.babId === selectedBabId);
  const [selectedIktp, setSelectedIktp] = useState<string>(babSubbabs[0]?.iktpCode || 'IKTP 1.1.1');
  const [phaseTab, setPhaseTab] = useState<'memahami' | 'mengaplikasi' | 'merefleksi'>('memahami');
  const [miniAnswers, setMiniAnswers] = useState<Record<string, string>>({});

  const activeIktp = babSubbabs.some((s) => s.iktpCode === selectedIktp)
    ? selectedIktp
    : babSubbabs[0]?.iktpCode || 'IKTP 1.1.1';

  const activeBab = BABS.find((b) => b.id === selectedBabId) || BABS[0];
  const activeSubbab = SUBBABS.find((s) => s.iktpCode === activeIktp) || SUBBABS[0];
  const activeMaterial =
    UNIT_MATERIALS.find((m) => m.iktpCode === activeIktp) || UNIT_MATERIALS[0];

  const isCompleted = progress.completedMaterials.includes(activeIktp);
  const unitQuestions = QUESTION_BANK.filter(
    (q) => q.iktpCode === activeIktp && (q.type === 'single_choice' || q.type === 'true_false')
  ).slice(0, 2);

  const reflectionMap = progress.reflections[activeIktp] || {};
  const reflectionNote = progress.reflectionNotes[activeIktp] || '';

  return (
    <div className="space-y-6">
      {/* Bab Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Materi Pembelajaran Interaktif
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Pilih Bab dan Subbab untuk belajar dengan alur Memahami → Mengaplikasi → Merefleksi.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          {BABS.map((bab) => (
            <button
              key={bab.id}
              type="button"
              onClick={() => {
                onSelectBab(bab.id);
                const first = SUBBABS.find((s) => s.babId === bab.id);
                if (first) setSelectedIktp(first.iktpCode);
              }}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedBabId === bab.id
                  ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-700 dark:text-sky-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              Bab {bab.number}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Layout: Left Subbab Navigator + Right Unit Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="space-y-4 lg:col-span-4">
          <div className="a11y-card overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <img
              src={activeBab.imageUrl}
              alt={`Ilustrasi ${activeBab.title}`}
              referrerPolicy="no-referrer"
              className="h-40 w-full object-cover"
            />
            <div className="p-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Bab {activeBab.number} · {activeBab.sourcePages}
              </p>
              <h2 className="font-display mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {activeBab.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {activeBab.cpStatement}
              </p>
            </div>
          </div>

          <div className="a11y-card rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Daftar Subbab / IKTP Bab {activeBab.number}
            </h3>
            <div className="mt-3 space-y-2">
              {babSubbabs.map((sub) => {
                const active = sub.iktpCode === activeIktp;
                const done = progress.completedMaterials.includes(sub.iktpCode);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedIktp(sub.iktpCode)}
                    className={`w-full rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-sky-500 bg-sky-50/70 dark:border-sky-400 dark:bg-sky-950/50'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-sky-700 dark:text-sky-300">
                        {sub.code} · {sub.iktpCode}
                      </span>
                      <span
                        className={`font-medium ${
                          done
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {done ? '✓ Selesai' : 'Belum'}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                      {sub.title}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onNavigate('lab', activeBab.id)}
                className="inline-flex w-full min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <Compass className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span>Buka Lab Virtual &amp; Video Bab {activeBab.number}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Right Area: Active Unit Content */}
        <section className="space-y-5 lg:col-span-8">
          <div className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {activeSubbab.code} · {activeIktp} · Bab {activeBab.number}
                </p>
                <h2 className="font-display mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                  {activeMaterial.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    speakIndonesian(
                      `${activeMaterial.title}. ${activeMaterial.apersepsi} ${activeMaterial.learningGoal}`,
                      progress.accessibility.ttsEnabled
                    )
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Volume2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  <span>Bacakan</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleMaterialComplete(activeIktp)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isCompleted
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-sky-600 text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isCompleted ? 'Sudah Dipelajari ✓' : 'Tandai Selesai (+25 XP)'}</span>
                </button>
              </div>
            </div>

            {/* Apersepsi, Pertanyaan Pemantik, Tujuan & Prasyarat */}
            <div className="mt-5 grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 dark:bg-slate-800/60">
              <div>
                <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                  Apersepsi &amp; Pertanyaan Pemantik
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                  {activeMaterial.apersepsi}
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                  “{activeMaterial.pemantikQuestion}”
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Tujuan &amp; Prasyarat Belajar
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                  {activeMaterial.learningGoal}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  <strong>Prasyarat:</strong> {activeMaterial.prerequisite}
                </p>
              </div>
            </div>

            {/* 3 Pengalaman Belajar Segmented Tabs */}
            <div className="mt-5 flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {[
                { id: 'memahami', label: '1. Memahami Konsep' },
                { id: 'mengaplikasi', label: '2. Mengaplikasi & Latihan' },
                { id: 'merefleksi', label: '3. Merefleksi & Tindak Lanjut' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setPhaseTab(tab.id as 'memahami' | 'mengaplikasi' | 'merefleksi')
                  }
                  className={`min-h-[40px] flex-1 rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    phaseTab === tab.id
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: MEMAHAMI */}
            {phaseTab === 'memahami' && (
              <div className="mt-5 space-y-5">
                <div className="space-y-2">
                  <h3 className="font-display flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                    <BookOpenCheck className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    <span>Materi Inti dari Modul Sumber PJOK Kelas 3</span>
                  </h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {activeMaterial.sourceFacts.map((fact, idx) => (
                      <li
                        key={idx}
                        className="rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
                  <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                    Pengetahuan Tambahan &amp; Catatan Transparansi Sumber
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeMaterial.missingPageNotice}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                    {activeMaterial.pedagogicalEnrichment.map((enr, idx) => (
                      <li key={idx}>• {enr}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Contoh Konkret &amp; Penguatan Literasi-Numerasi
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {activeMaterial.concreteExamples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                      >
                        <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {ex.title}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {ex.detail}
                        </p>
                        <p className="mt-2 text-xs font-medium text-sky-700 dark:text-sky-300">
                          {ex.numeracyOrLiteracyNote}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                    <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                    <span>Hati-Hati Miskonsepsi yang Sering Terjadi!</span>
                  </h3>
                  <div className="space-y-2">
                    {activeMaterial.misconceptions.map((m, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 p-4 text-sm dark:border-slate-800"
                      >
                        <p className="font-semibold text-rose-700 dark:text-rose-300">
                          Anggapan Keliru: {m.myth}
                        </p>
                        <p className="mt-1 text-slate-700 dark:text-slate-200">
                          <strong>Yang Benar:</strong> {m.correction}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: MENGAPLIKASI */}
            {phaseTab === 'mengaplikasi' && (
              <div className="mt-5 space-y-5">
                <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-900/60 dark:bg-sky-950/20">
                  <h3 className="font-display flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                    <Sparkles className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    <span>{activeMaterial.interactive4CTask.title}</span>
                  </h3>
                  <ol className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                    {activeMaterial.interactive4CTask.instructions.map((ins, i) => (
                      <li key={i}>
                        {i + 1}. {ins}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-2 text-xs font-semibold text-sky-800 dark:text-sky-300">
                    Fokus Keterampilan 4C: {activeMaterial.interactive4CTask.skillFocus}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Simulasi &amp; Flowchart Interaktif Bab {activeBab.number}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Ubah parameter gerak secara langsung dan pelajari alur langkah-langkah amannya.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('lab', activeBab.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
                  >
                    <span>Buka Lab Virtual</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                    <HelpCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Cek Pemahaman Cepat ({activeIktp})</span>
                  </h3>

                  {unitQuestions.map((q, qIdx) => {
                    const picked = miniAnswers[q.id];
                    const isRight = picked === q.correctAnswer;
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                      >
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Latihan {qIdx + 1} · {q.cognitiveLevel} · Sumber: {q.sourceRef}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                          {q.prompt}
                        </p>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {(q.options || []).map((opt) => {
                            const selected = picked === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setMiniAnswers((prev) => ({ ...prev, [q.id]: opt }))
                                }
                                className={`min-h-[40px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                                  selected
                                    ? opt === q.correctAnswer
                                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-200'
                                      : 'border-rose-600 bg-rose-50 text-rose-900 dark:border-rose-400 dark:bg-rose-950/50 dark:text-rose-200'
                                    : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {picked && (
                          <div
                            className={`mt-3 rounded-lg p-3 text-xs leading-relaxed ${
                              isRight
                                ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : 'bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                            }`}
                          >
                            <strong>{isRight ? '✓ Jawaban Benar: ' : '✕ Perlu Diperbaiki: '}</strong>
                            {isRight ? q.feedbackCorrect : q.feedbackIncorrect}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: MEREFLEKSI */}
            {phaseTab === 'merefleksi' && (
              <div className="mt-5 space-y-5">
                <div className="space-y-3">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Refleksi Diri Murid (Tersimpan Lokal)
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Beri tanda sesuai kemampuanmu saat ini (mengikuti format Refleksi Modul Hal. 12, 28, dan 57).
                  </p>
                  <div className="space-y-2">
                    {activeMaterial.reflectionChecklist.map((statement, idx) => {
                      const val = reflectionMap[idx];
                      return (
                        <div
                          key={idx}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
                        >
                          <span className="text-sm text-slate-800 dark:text-slate-200">
                            {idx + 1}. {statement}
                          </span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => onSaveReflection(activeIktp, idx, true)}
                              className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold ${
                                val === true
                                  ? 'bg-emerald-600 text-white'
                                  : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                              }`}
                            >
                              Ya, Bisa
                            </button>
                            <button
                              type="button"
                              onClick={() => onSaveReflection(activeIktp, idx, false)}
                              className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold ${
                                val === false
                                  ? 'bg-amber-600 text-white'
                                  : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                              }`}
                            >
                              Belum
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div>
                    <label
                      htmlFor="reflection-note"
                      className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Catatan Pengalaman Gerakmu (Opsional):
                    </label>
                    <textarea
                      id="reflection-note"
                      rows={2}
                      value={reflectionNote}
                      onChange={(e) => onSaveReflectionNote(activeIktp, e.target.value)}
                      placeholder="Contoh: Saya sudah bisa melompati rintangan tanpa menginjak garis..."
                      className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Rangkuman Capaian Belajar
                  </h3>
                  <ul className="mt-2 space-y-1 text-sm text-slate-700 dark:text-slate-200">
                    {activeMaterial.summaryPoints.map((pt, idx) => (
                      <li key={idx}>• {pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                      <Lightbulb className="h-4 w-4" />
                      <span>Tindak Lanjut Remedial ({activeIktp})</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                      {activeMaterial.remedialTip}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                      <Sparkles className="h-4 w-4" />
                      <span>Tantangan Pengayaan ({activeIktp})</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                      {activeMaterial.enrichmentChallenge}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
