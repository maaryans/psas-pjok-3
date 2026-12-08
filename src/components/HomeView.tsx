import React from 'react';
import {
  Activity,
  Award,
  BookOpen,
  ClipboardCheck,
  Compass,
  Gamepad2,
  PlayCircle,
  ArrowRight,
  Info,
} from 'lucide-react';
import { BABS, SCHOOL_IDENTITY, SUBBABS } from '../data/curriculum';
import { AppTab, StudentProgress } from '../types/mpi';
import { SchoolLogoPlaceholder } from './SchoolLogoPlaceholder';
import heroImg from '../assets/images/hero_pjok_sd3_1796718908775.jpg';

interface HomeViewProps {
  progress: StudentProgress;
  onNavigate: (tab: AppTab, babId?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ progress, onNavigate }) => {
  const bestUas = progress.quizAttempts
    .filter((a) => a.mode === 'evaluasi')
    .reduce((max, a) => Math.max(max, a.normalizedScore), 0);

  return (
    <div className="space-y-12">
      {/* Hero Split Section */}
      <section className="a11y-card overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="space-y-5">
              {/* School Identity Lockup (in Hero, not Top Bar) */}
              <div className="flex items-center gap-3.5">
                <SchoolLogoPlaceholder className="h-12 w-12" />
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {SCHOOL_IDENTITY.schoolName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {SCHOOL_IDENTITY.subject} · {SCHOOL_IDENTITY.phase} · {SCHOOL_IDENTITY.grade}
                  </p>
                </div>
              </div>

              <h1
                className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                Siap Ulangan Akhir Semester PJOK Kelas 3 dengan Cara Seru &amp; Interaktif
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Halo <span className="font-semibold text-slate-900 dark:text-white">{progress.studentName}</span>!
                Pelajari 4 Bab gerak dasar dari Modul Semester Gasal, uji teknikmu di Lab Gerak Virtual,
                mainkan Game Edukasi, lalu taklukkan Evaluasi UAS 54 soal.
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pengampu: {SCHOOL_IDENTITY.teachers} · Tahun Ajaran {SCHOOL_IDENTITY.academicYear} · Model: Pembelajaran Mendalam (5E)
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('materi', 'bab1')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <BookOpen className="h-4 w-4" />
                <span>Mulai Belajar Bab 1</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('evaluasi')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <ClipboardCheck className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span>Simulasi UAS 54 Soal</span>
              </button>
            </div>
          </div>

          <div className="relative min-h-[260px] bg-slate-100 lg:col-span-5 dark:bg-slate-800">
            <img
              src={heroImg}
              alt="Siswa kelas 3 SD Negeri Pagebarang 01 berolahraga lari, melompat, melempar bola, dan berlatih keseimbangan"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4-Column Quick Metrics Strip (Below Hero) */}
      <section aria-label="Ringkasan capaian belajar" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="a11y-card rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Unit Materi (IKTP)</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {progress.completedMaterials.length} / {SUBBABS.length}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Selesai dipelajari</p>
        </div>

        <div className="a11y-card rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Lab Gerak Virtual</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {progress.completedLabs.length} / 4
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Simulasi interaktif</p>
        </div>

        <div className="a11y-card rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Nilai UAS Terbaik</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {bestUas > 0 ? `${bestUas}/100` : 'Belum ada'}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Target tuntas 75</p>
        </div>

        <div className="a11y-card rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Poin XP &amp; Lencana</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {progress.xp} XP · {progress.unlockedBadges.length}/6
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Tersimpan di perangkat</p>
        </div>
      </section>

      {/* Alur Belajar 4 Langkah (Deep Learning: Memahami - Mengaplikasi - Merefleksi - Evaluasi) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Alur Belajar Mendalam (4 Langkah Mudah)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Ikuti langkah belajar berkesadaran, bermakna, dan menggembirakan berikut ini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('kurikulum')}
            className="text-sm font-semibold text-sky-700 hover:underline dark:text-sky-400"
          >
            Lihat Peta Kurikulum &amp; Matriks Keterlacakan →
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '01. Memahami',
              title: 'Baca & Tonton Video Gerak',
              desc: 'Pahami konsep dasar, contoh konkret, serta hindari kesalahan gerak yang sering terjadi.',
              icon: PlayCircle,
              actionLabel: 'Buka Materi',
              tab: 'materi' as AppTab,
            },
            {
              step: '02. Mengaplikasi',
              title: 'Coba Lab Virtual & Flowchart',
              desc: 'Atur kecepatan lari, sudut lemparan bola, dan keseimbangan pesawat terbang secara interaktif.',
              icon: Compass,
              actionLabel: 'Buka Lab Virtual',
              tab: 'lab' as AppTab,
            },
            {
              step: '03. Bermain & Refleksi',
              title: 'Mainkan Game Edukasi',
              desc: 'Pilah gerakan dengan cepat dan lompati rintangan sambil mengisi refleksi kemampuanmu.',
              icon: Gamepad2,
              actionLabel: 'Main Game',
              tab: 'game' as AppTab,
            },
            {
              step: '04. Evaluasi',
              title: 'Latihan Adaptif & UAS 54 Soal',
              desc: 'Uji kesiapan UAS selama 54 menit dan lihat analitik remedial atau pengayaanmu.',
              icon: Award,
              actionLabel: 'Lihat Analitik',
              tab: 'analitik' as AppTab,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="a11y-card flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">{item.step}</p>
                  <div className="mt-2 flex items-center gap-2.5">
                    <Icon className="h-5 w-5 shrink-0 text-slate-700 dark:text-slate-200" />
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(item.tab)}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-400"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4 Bab Cards */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            4 Bab Materi Persiapan Ulangan Akhir Semester
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Pilih salah satu Bab untuk mulai mempelajari subbab dan indikator pencapaian (IKTP).
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {BABS.map((bab) => {
            const babSubbabs = SUBBABS.filter((s) => s.babId === bab.id);
            const completedCount = babSubbabs.filter((s) =>
              progress.completedMaterials.includes(s.iktpCode)
            ).length;

            return (
              <article
                key={bab.id}
                className="a11y-card flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
              >
                <div className="relative h-48 bg-slate-100 dark:bg-slate-800">
                  <img
                    src={bab.imageUrl}
                    alt={`Ilustrasi Bab ${bab.number}: ${bab.title}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Bab {bab.number} · {babSubbabs.length} Subbab/IKTP · Selesai {completedCount}/
                      {babSubbabs.length}
                    </p>
                    <h3 className="font-display mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
                      {bab.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {bab.cpStatement}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {babSubbabs.map((sub) => (
                        <li key={sub.id} className="flex items-start gap-2">
                          <Activity className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                          <span>
                            <strong className="text-slate-800 dark:text-slate-100">{sub.code}:</strong>{' '}
                            {sub.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('materi', bab.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                    >
                      <span>Pelajari Bab {bab.number}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('lab', bab.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <span>Buka Lab &amp; Video</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Source Audit Transparency Notice */}
      <section className="a11y-card rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
          <div className="space-y-1 text-sm">
            <h3 className="font-display font-bold text-slate-900 dark:text-white">
              Transparansi Sumber Modul &amp; Penyimpanan Lokal
            </h3>
            <p className="text-slate-600 dark:text-slate-300">
              Seluruh struktur kurikulum, soal asesmen, dan contoh gerak disusun dari dokumen foto{' '}
              <em>{SCHOOL_IDENTITY.sourceBook}</em> yang terlampir (Halaman 1–2, 12–16, 28–36, 47–50, 57–63).
              Bagian halaman materi inti yang belum terlampir ditandai secara transparan pada halaman{' '}
              <button
                type="button"
                onClick={() => onNavigate('kurikulum')}
                className="font-semibold text-sky-700 underline dark:text-sky-400"
              >
                Kurikulum &amp; Matriks
              </button>
              . Progres belajar disimpan secara lokal di browser perangkat ini tanpa akun atau server eksternal.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
