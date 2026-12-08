import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, FileSearch, Layers } from 'lucide-react';
import {
  BABS,
  SCHOOL_IDENTITY,
  SOURCE_AUDIT,
  SUBBABS,
  TRACEABILITY_MATRIX,
} from '../data/curriculum';
import { QUESTION_DISTRIBUTION_SUMMARY } from '../data/questions';

export const CurriculumMatrixView: React.FC = () => {
  const [selectedBabFilter, setSelectedBabFilter] = useState<string>('all');

  const filteredMatrix =
    selectedBabFilter === 'all'
      ? TRACEABILITY_MATRIX
      : TRACEABILITY_MATRIX.filter((row) =>
          row.babTitle.toLowerCase().includes(`bab ${selectedBabFilter.replace('bab', '')}:`)
        );

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Pemetaan Kurikulum, Audit Sumber &amp; Matriks Keterlacakan
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Dokumen keterlacakan lengkap untuk 4 Bab/CP, 9 Subbab/TP, 9 IKTP, serta distribusi 54 butir soal
          evaluasi pada {SCHOOL_IDENTITY.schoolName} ({SCHOOL_IDENTITY.academicYear}).
        </p>
      </div>

      {/* Audit Sumber */}
      <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5">
          <FileSearch className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            1. Hasil Pemeriksaan Sumber Modul Terlampir
          </h2>
        </div>

        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div className="flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>Halaman yang Tersedia &amp; Terbaca (27 Foto Halaman)</span>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {SOURCE_AUDIT.availablePages.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div className="flex items-center gap-2 font-semibold text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4" />
              <span>Halaman yang Belum Terlampir (Ditandai Transparan)</span>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {SOURCE_AUDIT.missingPages.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
          <strong>Catatan Kebijakan Akurasi:</strong> {SOURCE_AUDIT.assumptionNote}
        </p>
      </section>

      {/* CP - TP - IKTP Structure */}
      <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5">
          <Layers className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            2. Struktur CP – TP – IKTP &amp; Model Pembelajaran
          </h2>
        </div>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          <strong>Model Pilihan:</strong> {SCHOOL_IDENTITY.modelName}. {SCHOOL_IDENTITY.modelRationale}
        </p>

        <div className="mt-5 space-y-5">
          {BABS.map((bab) => {
            const subbabs = SUBBABS.filter((s) => s.babId === bab.id);
            return (
              <div
                key={bab.id}
                className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    BAB {bab.number} / CP: {bab.title}
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Sumber: {bab.sourcePages} · Belum terlampir: {bab.missingPages}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">{bab.cpStatement}</p>

                <div className="mt-3 space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                  {subbabs.map((sub) => (
                    <div key={sub.id} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {sub.code} / TP: {sub.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {sub.recommendedTpStatement}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-sky-800 dark:text-sky-300">
                        {sub.iktpCode}: {sub.iktpStatement}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Distribusi Soal & Aturan Skor */}
      <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          3. Distribusi Final 54 Soal &amp; Aturan Normalisasi Skor
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Setiap IKTP (9 IKTP) diuji secara proporsional oleh <strong>6 butir soal</strong> (2 PG Tunggal,
          1 PG Kompleks, 1 Benar/Salah, 1 Menjodohkan, 1 Isian Singkat) sehingga total tepat 54 soal dengan
          durasi 54 menit.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="py-2 pr-4 font-semibold">Jenis Soal</th>
                <th className="py-2 pr-4 font-semibold">Jumlah Soal</th>
                <th className="py-2 pr-4 font-semibold">Bobot / Soal</th>
                <th className="py-2 font-semibold">Total Poin Mentah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {QUESTION_DISTRIBUTION_SUMMARY.byType.map((row) => (
                <tr key={row.type}>
                  <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-slate-100">
                    {row.label}
                  </td>
                  <td className="font-mono-tabular py-2.5 pr-4 text-slate-700 dark:text-slate-300">
                    {row.count}
                  </td>
                  <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-300">{row.pointsEach}</td>
                  <td className="font-mono-tabular py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                    {row.totalPoints}
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-bold dark:bg-slate-800/60">
                <td className="py-2.5 pr-4">Total</td>
                <td className="font-mono-tabular py-2.5 pr-4">
                  {QUESTION_DISTRIBUTION_SUMMARY.totalQuestions} soal
                </td>
                <td className="py-2.5 pr-4">Normalisasi → Skala 0–100</td>
                <td className="font-mono-tabular py-2.5">
                  {QUESTION_DISTRIBUTION_SUMMARY.maxRawScore} poin → 100
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Matriks Keterlacakan 9 IKTP */}
      <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              4. Matriks Keterlacakan Lengkap (9 IKTP)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Menghubungkan CP, TP, IKTP, prasyarat, aktivitas 3 pengalaman belajar, nomor soal, kriteria, serta remedial/pengayaan.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {[
              { id: 'all', label: 'Semua Bab' },
              { id: 'bab1', label: 'Bab 1' },
              { id: 'bab2', label: 'Bab 2' },
              { id: 'bab3', label: 'Bab 3' },
              { id: 'bab4', label: 'Bab 4' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedBabFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedBabFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {filteredMatrix.map((row) => (
            <div
              key={row.iktpCode}
              className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
                <span className="font-display text-sm font-bold text-sky-700 dark:text-sky-300">
                  {row.iktpCode} — {row.tpTitle}
                </span>
                <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                  Soal: {row.questionIds.join(', ')}
                </span>
              </div>

              <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">CP Induk &amp; IKTP</p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                    {row.babTitle}. {row.iktpStatement}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">Prasyarat &amp; Materi Inti</p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                    Prasyarat: {row.prerequisite} Inti: {row.coreMaterial}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">Contoh Kontekstual</p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">{row.contextExample}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    Aktivitas Memahami · Mengaplikasi · Merefleksi
                  </p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                    1) {row.memahamiActivity} 2) {row.mengaplikasiActivity} 3) {row.merefleksiActivity}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    Asesmen &amp; Kriteria Keberhasilan
                  </p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                    {row.assessmentForm}. {row.successCriteria}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">Remedial &amp; Pengayaan</p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                    Remedial: {row.remedialPlan} Pengayaan: {row.enrichmentPlan}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
