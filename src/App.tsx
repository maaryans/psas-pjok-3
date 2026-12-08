import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnalyticsPortfolioView } from './components/AnalyticsPortfolioView';
import { CreditsAndGuideView } from './components/CreditsAndGuideView';
import { CurriculumMatrixView } from './components/CurriculumMatrixView';
import { GameView } from './components/GameView';
import { HomeView } from './components/HomeView';
import { LearnView } from './components/LearnView';
import { NavbarAndToolbar } from './components/NavbarAndToolbar';
import { QuizEvaluationView } from './components/QuizEvaluationView';
import { VirtualLabView } from './components/VirtualLabView';
import { SCHOOL_IDENTITY, SUBBABS } from './data/curriculum';
import { AccessibilitySettings, AppTab, QuizAttempt, StudentProgress } from './types/mpi';
import {
  computeBadges,
  loadProgress,
  resetProgress,
  saveProgress,
} from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('beranda');
  const [selectedBabId, setSelectedBabId] = useState<string>('bab1');
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [resetBanner, setResetBanner] = useState<boolean>(false);

  // Persist progress to localStorage whenever it changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Sync theme and accessibility classes to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.accessibility.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.classList.remove('a11y-text-lg', 'a11y-text-xl');
    if (progress.accessibility.fontSize === 'large') {
      root.classList.add('a11y-text-lg');
    } else if (progress.accessibility.fontSize === 'xlarge') {
      root.classList.add('a11y-text-xl');
    }

    if (progress.accessibility.highContrast) {
      root.classList.add('a11y-high-contrast');
    } else {
      root.classList.remove('a11y-high-contrast');
    }
  }, [progress.accessibility]);

  // Listen to fullscreen state and scroll position
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    const onScroll = () => setShowScrollTop(window.scrollY > 280);

    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback gracefully if iframe/browser restricts fullscreen
    }
  };

  const handleNavigate = (tab: AppTab, babId?: string) => {
    if (babId) setSelectedBabId(babId);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateAccessibility = (patch: Partial<AccessibilitySettings>) => {
    setProgress((prev) => ({
      ...prev,
      accessibility: { ...prev.accessibility, ...patch },
    }));
  };

  const handleUpdateStudentName = (name: string) => {
    setProgress((prev) => ({ ...prev, studentName: name }));
  };

  const handleToggleMaterialComplete = (iktpCode: string) => {
    setProgress((prev) => {
      const exists = prev.completedMaterials.includes(iktpCode);
      const completedMaterials = exists
        ? prev.completedMaterials.filter((c) => c !== iktpCode)
        : [...prev.completedMaterials, iktpCode];
      const xp = exists ? Math.max(0, prev.xp - 25) : prev.xp + 25;
      const next: StudentProgress = { ...prev, completedMaterials, xp };
      return { ...next, unlockedBadges: computeBadges(next) };
    });
  };

  const handleSaveReflection = (iktpCode: string, itemIdx: number, value: boolean) => {
    setProgress((prev) => ({
      ...prev,
      reflections: {
        ...prev.reflections,
        [iktpCode]: {
          ...(prev.reflections[iktpCode] || {}),
          [itemIdx]: value,
        },
      },
    }));
  };

  const handleSaveReflectionNote = (iktpCode: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      reflectionNotes: { ...prev.reflectionNotes, [iktpCode]: note },
    }));
  };

  const handleCompleteLab = (babId: string) => {
    setProgress((prev) => {
      if (prev.completedLabs.includes(babId)) return prev;
      const next: StudentProgress = {
        ...prev,
        completedLabs: [...prev.completedLabs, babId],
        xp: prev.xp + 30,
      };
      return { ...next, unlockedBadges: computeBadges(next) };
    });
  };

  const handleCompleteFlowchart = (babId: string) => {
    setProgress((prev) => {
      if (prev.completedFlowcharts.includes(babId)) return prev;
      return {
        ...prev,
        completedFlowcharts: [...prev.completedFlowcharts, babId],
        xp: prev.xp + 15,
      };
    });
  };

  const handleCompleteVideo = (babId: string) => {
    setProgress((prev) => {
      if (prev.completedVideos.includes(babId)) return prev;
      return {
        ...prev,
        completedVideos: [...prev.completedVideos, babId],
        xp: prev.xp + 20,
      };
    });
  };

  const handleSaveGameScore = (game: 'sort' | 'arcade', score: number) => {
    setProgress((prev) => {
      const category = game === 'sort' ? 'Game Pilah Gerak' : 'Game Tangkap & Lompat';
      const newEntry = {
        id: `lb-${Date.now()}`,
        studentName: prev.studentName,
        category: category as 'Game Pilah Gerak' | 'Game Tangkap & Lompat',
        score,
        date: new Date().toISOString(),
      };
      const leaderboard = [...prev.leaderboard, newEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, 15);

      return {
        ...prev,
        gameHighScoreSort:
          game === 'sort' ? Math.max(prev.gameHighScoreSort, score) : prev.gameHighScoreSort,
        gameHighScoreArcade:
          game === 'arcade'
            ? Math.max(prev.gameHighScoreArcade, score)
            : prev.gameHighScoreArcade,
        xp: prev.xp + Math.min(50, Math.round(score / 4)),
        leaderboard,
      };
    });
  };

  const handleSaveQuizAttempt = (attempt: QuizAttempt) => {
    setProgress((prev) => {
      const quizAttempts = [attempt, ...prev.quizAttempts].slice(0, 20);
      let leaderboard = prev.leaderboard;
      if (attempt.mode === 'evaluasi') {
        leaderboard = [
          ...prev.leaderboard,
          {
            id: `lb-${Date.now()}`,
            studentName: prev.studentName,
            category: 'UAS 54 Soal' as const,
            score: attempt.normalizedScore,
            date: attempt.timestamp,
          },
        ]
          .sort((a, b) => b.score - a.score)
          .slice(0, 15);
      }

      const next: StudentProgress = {
        ...prev,
        quizAttempts,
        leaderboard,
        xp: prev.xp + Math.round(attempt.normalizedScore / 2),
      };
      return { ...next, unlockedBadges: computeBadges(next) };
    });
  };

  const handleResetProgress = () => {
    const fresh = resetProgress();
    setProgress(fresh);
    setResetBanner(true);
    window.setTimeout(() => setResetBanner(false), 3500);
  };

  const totalUnits = SUBBABS.length + 4; // 9 IKTP materials + 4 Labs
  const doneUnits = progress.completedMaterials.length + progress.completedLabs.length;
  const overallProgressPct = Math.min(100, Math.round((doneUnits / totalUnits) * 100));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <NavbarAndToolbar
        activeTab={activeTab}
        onNavigate={(tab) => handleNavigate(tab)}
        accessibility={progress.accessibility}
        onUpdateAccessibility={handleUpdateAccessibility}
        studentName={progress.studentName}
        onUpdateStudentName={handleUpdateStudentName}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        overallProgressPct={overallProgressPct}
      />

      {resetBanner && (
        <div
          role="status"
          className="mx-auto mt-4 max-w-7xl px-4 sm:px-6"
        >
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200">
            Progres belajar lokal pada perangkat ini berhasil diatur ulang.
          </p>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {activeTab === 'beranda' && (
          <HomeView progress={progress} onNavigate={handleNavigate} />
        )}
        {activeTab === 'kurikulum' && <CurriculumMatrixView />}
        {activeTab === 'materi' && (
          <LearnView
            selectedBabId={selectedBabId}
            onSelectBab={setSelectedBabId}
            progress={progress}
            onToggleMaterialComplete={handleToggleMaterialComplete}
            onSaveReflection={handleSaveReflection}
            onSaveReflectionNote={handleSaveReflectionNote}
            onNavigate={handleNavigate}
          />
        )}
        {activeTab === 'lab' && (
          <VirtualLabView
            selectedBabId={selectedBabId}
            onSelectBab={setSelectedBabId}
            progress={progress}
            onCompleteLab={handleCompleteLab}
            onCompleteFlowchart={handleCompleteFlowchart}
            onCompleteVideo={handleCompleteVideo}
          />
        )}
        {activeTab === 'game' && (
          <GameView progress={progress} onSaveGameScore={handleSaveGameScore} />
        )}
        {activeTab === 'evaluasi' && (
          <QuizEvaluationView
            progress={progress}
            onSaveAttempt={handleSaveQuizAttempt}
            onNavigateToLearn={(babId) => handleNavigate('materi', babId)}
          />
        )}
        {activeTab === 'analitik' && (
          <AnalyticsPortfolioView
            progress={progress}
            onResetProgress={handleResetProgress}
            onNavigate={handleNavigate}
          />
        )}
        {activeTab === 'kredit' && <CreditsAndGuideView />}
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white py-6 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <p>
            MPI PJOK Kelas 3 — {SCHOOL_IDENTITY.schoolName} ({SCHOOL_IDENTITY.teachers} · TA{' '}
            {SCHOOL_IDENTITY.academicYear})
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('kurikulum')}
              className="hover:text-slate-900 hover:underline dark:hover:text-white"
            >
              Matriks Kurikulum
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('kredit')}
              className="hover:text-slate-900 hover:underline dark:hover:text-white"
            >
              Panduan &amp; Kredit
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-To-Top Button (Bottom-Right Corner as requested) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Naik ke atas halaman"
          title="Naik ke atas"
          className="no-print fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-sky-600 text-white shadow-lg transition-transform hover:scale-105 hover:bg-sky-700 dark:border-slate-700 dark:bg-sky-500 dark:text-slate-950"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
