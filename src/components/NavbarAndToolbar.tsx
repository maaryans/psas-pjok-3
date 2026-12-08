import React, { useState } from 'react';
import {
  Accessibility,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  UserCheck,
  Volume2,
  VolumeX,
  Menu,
  X,
} from 'lucide-react';
import { AccessibilitySettings, AppTab } from '../types/mpi';

interface NavbarAndToolbarProps {
  activeTab: AppTab;
  onNavigate: (tab: AppTab) => void;
  accessibility: AccessibilitySettings;
  onUpdateAccessibility: (patch: Partial<AccessibilitySettings>) => void;
  studentName: string;
  onUpdateStudentName: (name: string) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  overallProgressPct: number;
}

const PRIMARY_NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'lab', label: 'Lab & Video' },
  { id: 'game', label: 'Game Edukasi' },
  { id: 'analitik', label: 'Analitik' },
];

const SECONDARY_NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'kurikulum', label: 'Kurikulum & Matriks' },
  { id: 'kredit', label: 'Panduan & Kredit' },
];

export const NavbarAndToolbar: React.FC<NavbarAndToolbarProps> = ({
  activeTab,
  onNavigate,
  accessibility,
  onUpdateAccessibility,
  studentName,
  onUpdateStudentName,
  isFullscreen,
  onToggleFullscreen,
  overallProgressPct,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(studentName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameDraft.trim();
    if (cleaned) {
      onUpdateStudentName(cleaned.slice(0, 32));
    }
    setEditingName(false);
  };

  return (
    <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
      {/* Strict 3-zone Top Navigation Bar */}
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single-line Brand Title */}
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="font-display text-left text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 dark:text-slate-100 dark:hover:text-sky-300"
        >
          MPI PJOK Kelas 3
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex dark:text-slate-300"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                  isActive
                    ? 'border-sky-600 font-semibold text-sky-700 dark:border-sky-400 dark:text-sky-300'
                    : 'border-transparent hover:border-slate-300 hover:text-slate-900 dark:hover:border-slate-600 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('evaluasi')}
            className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'evaluasi'
                ? 'bg-sky-800 text-white dark:bg-sky-400 dark:text-slate-950'
                : 'bg-sky-600 text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400'
            }`}
          >
            Evaluasi UAS
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-2 gap-2">
            {[...PRIMARY_NAV_ITEMS, ...SECONDARY_NAV_ITEMS].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Workspace Utility Bar (below top bar) */}
      <div className="border-t border-slate-100 bg-slate-50/90 dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6">
          {/* Left: Secondary links & progress indicator */}
          <div className="flex flex-wrap items-center gap-4 text-slate-600 dark:text-slate-300">
            <div className="hidden items-center gap-4 sm:flex">
              {SECONDARY_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`whitespace-nowrap font-medium transition-colors ${
                    activeTab === item.id
                      ? 'text-sky-700 underline underline-offset-4 dark:text-sky-300'
                      : 'hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                |
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-medium">Progres Belajar:</span>
              <div
                className="h-2 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                role="progressbar"
                aria-valuenow={overallProgressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Persentase progres belajar"
              >
                <div
                  className="h-full bg-emerald-600 transition-all dark:bg-emerald-400"
                  style={{ width: `${overallProgressPct}%` }}
                />
              </div>
              <span className="font-mono-tabular font-semibold text-slate-800 dark:text-slate-100">
                {overallProgressPct}%
              </span>
            </div>
          </div>

          {/* Right: Student local name + Theme + Fullscreen + A11y */}
          <div className="flex flex-wrap items-center gap-2">
            {editingName ? (
              <form onSubmit={handleSaveName} className="flex items-center gap-1.5">
                <label htmlFor="student-name-input" className="sr-only">
                  Nama panggilan murid
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  maxLength={32}
                  placeholder="Nama panggilan"
                  className="h-8 w-36 rounded-md border border-slate-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <button
                  type="submit"
                  className="h-8 rounded-md bg-sky-600 px-2.5 text-xs font-medium text-white hover:bg-sky-700"
                >
                  Simpan
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setNameDraft(studentName);
                  setEditingName(true);
                }}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                title="Ubah nama panggilan murid (disimpan di perangkat ini)"
              >
                <UserCheck className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                <span className="max-w-[120px] truncate">{studentName}</span>
              </button>
            )}

            {/* Theme Light/Dark Toggle */}
            <button
              type="button"
              onClick={() =>
                onUpdateAccessibility({
                  theme: accessibility.theme === 'light' ? 'dark' : 'light',
                })
              }
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label={
                accessibility.theme === 'light'
                  ? 'Aktifkan mode gelap'
                  : 'Aktifkan mode terang'
              }
            >
              {accessibility.theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-600" />
                  <span className="hidden sm:inline">Mode Gelap</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Mode Terang</span>
                </>
              )}
            </button>

            {/* Fullscreen Toggle */}
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Normal</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Layar Penuh</span>
                </>
              )}
            </button>

            {/* Accessibility Panel Toggle */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setA11yOpen((prev) => !prev)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors ${
                  a11yOpen || accessibility.highContrast || accessibility.fontSize !== 'normal'
                    ? 'border-sky-600 bg-sky-50 text-sky-700 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
                aria-expanded={a11yOpen}
                aria-label="Pengaturan aksesibilitas"
              >
                <Accessibility className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Aksesibilitas</span>
              </button>

              {a11yOpen && (
                <div
                  role="dialog"
                  aria-label="Panel aksesibilitas"
                  className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-900"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Bantuan Baca & Aksesibilitas
                    </span>
                    <button
                      type="button"
                      onClick={() => setA11yOpen(false)}
                      className="rounded p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                      aria-label="Tutup pengaturan aksesibilitas"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                        Ukuran Huruf
                      </span>
                      <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                        {(
                          [
                            { id: 'normal', label: 'Normal' },
                            { id: 'large', label: 'Besar' },
                            { id: 'xlarge', label: 'Ekstra' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onUpdateAccessibility({ fontSize: opt.id })}
                            className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                              accessibility.fontSize === opt.id
                                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        Kontras Tinggi & Spasi Nyaman
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateAccessibility({ highContrast: !accessibility.highContrast })
                        }
                        className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                          accessibility.highContrast
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {accessibility.highContrast ? 'Aktif' : 'Nonaktif'}
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        Pembaca Suara (Bahasa Indonesia)
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateAccessibility({ ttsEnabled: !accessibility.ttsEnabled })
                        }
                        className={`inline-flex items-center gap-1 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                          accessibility.ttsEnabled
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {accessibility.ttsEnabled ? (
                          <>
                            <Volume2 className="h-3.5 w-3.5" /> Aktif
                          </>
                        ) : (
                          <>
                            <VolumeX className="h-3.5 w-3.5" /> Mati
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
