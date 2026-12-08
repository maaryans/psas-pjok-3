import React, { useEffect, useState } from 'react';
import { Award, Gamepad2, Heart, Play, RotateCcw, Zap } from 'lucide-react';
import { StudentProgress } from '../types/mpi';

interface GameViewProps {
  progress: StudentProgress;
  onSaveGameScore: (game: 'sort' | 'arcade', score: number) => void;
}

interface SortCard {
  id: string;
  label: string;
  category: 'Lokomotor' | 'Nonlokomotor' | 'Manipulatif' | 'Senam';
  hint: string;
}

const SORT_DECK: SortCard[] = [
  { id: 's1', label: 'Lari jarak pendek 15 meter', category: 'Lokomotor', hint: 'Berpindah tempat dengan cepat' },
  { id: 's2', label: 'Memutar lengan dengan gelang raja', category: 'Nonlokomotor', hint: 'Kaki tetap di tempat' },
  { id: 's3', label: 'Melempar bola melambung', category: 'Manipulatif', hint: 'Memainkan benda/bola' },
  { id: 's4', label: 'Sikap pesawat terbang satu kaki', category: 'Senam', hint: 'Latihan keseimbangan senam lantai' },
  { id: 's5', label: 'Jalan berkelok-kelok melewati balok', category: 'Lokomotor', hint: 'Berpindah tempat berbelok' },
  { id: 's6', label: 'Meliukkan badan ke kanan dan kiri', category: 'Nonlokomotor', hint: 'Memutar sendi pinggang di tempat' },
  { id: 's7', label: 'Menendang bola dengan punggung kaki', category: 'Manipulatif', hint: 'Menggerakkan bola menggunakan kaki' },
  { id: 's8', label: 'Lompat kangkang melewati peti lompat', category: 'Senam', hint: 'Mendarat di atas matras' },
  { id: 's9', label: 'Melompati gawang kecil secara beregu', category: 'Lokomotor', hint: 'Berpindah melewati rintangan' },
  { id: 's10', label: 'Menekuk lutut di depan badan', category: 'Nonlokomotor', hint: 'Menekuk sendi tanpa berpindah' },
  { id: 's11', label: 'Menangkap bola menyusur tanah', category: 'Manipulatif', hint: 'Menguasai bola yang menggelinding' },
  { id: 's12', label: 'Berjalan di atas balok kayu', category: 'Senam', hint: 'Menjaga keseimbangan dinamis' },
];

export const GameView: React.FC<GameViewProps> = ({ progress, onSaveGameScore }) => {
  const [activeGame, setActiveGame] = useState<'sort' | 'arcade'>('sort');

  // Game 1: Pilah Gerak Cepat
  const [sortStarted, setSortStarted] = useState(false);
  const [sortIndex, setSortIndex] = useState(0);
  const [sortScore, setSortScore] = useState(0);
  const [sortLives, setSortLives] = useState(3);
  const [sortCombo, setSortCombo] = useState(0);
  const [sortFeedback, setSortFeedback] = useState<string>('');
  const [sortFinished, setSortFinished] = useState(false);

  // Game 2: Tangkap Bola & Lompat Gawang
  const [arcadeRunning, setArcadeRunning] = useState(false);
  const [playerY, setPlayerY] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [obstacleX, setObstacleX] = useState(520);
  const [obstacleKind, setObstacleKind] = useState<'gawang' | 'bola'>('gawang');
  const [arcadeScore, setArcadeScore] = useState(0);
  const [arcadeLives, setArcadeLives] = useState(3);
  const [arcadeOver, setArcadeOver] = useState(false);

  const startSortGame = () => {
    setSortStarted(true);
    setSortIndex(0);
    setSortScore(0);
    setSortLives(3);
    setSortCombo(0);
    setSortFeedback('');
    setSortFinished(false);
  };

  const handleSortChoice = (choice: SortCard['category']) => {
    if (!sortStarted || sortFinished) return;
    const card = SORT_DECK[sortIndex];
    const correct = card.category === choice;

    let newScore = sortScore;
    let newLives = sortLives;

    if (correct) {
      const gained = 10 + sortCombo * 2;
      newScore = sortScore + gained;
      setSortScore(newScore);
      setSortCombo((c) => c + 1);
      setSortFeedback(`✓ Hebat! "${card.label}" adalah ${card.category} (+${gained} poin).`);
    } else {
      newLives = sortLives - 1;
      setSortLives(newLives);
      setSortCombo(0);
      setSortFeedback(`✕ Ups! "${card.label}" termasuk ${card.category} (${card.hint}).`);
    }

    if (newLives <= 0 || sortIndex >= SORT_DECK.length - 1) {
      setSortFinished(true);
      setSortStarted(false);
      onSaveGameScore('sort', newScore);
    } else {
      setSortIndex((i) => i + 1);
    }
  };

  const triggerJump = () => {
    if (!arcadeRunning || isJumping) return;
    setIsJumping(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeGame === 'arcade' && arcadeRunning && (e.code === 'Space' || e.code === 'ArrowUp')) {
        e.preventDefault();
        triggerJump();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  useEffect(() => {
    if (!isJumping) return;
    let frame = 0;
    const timer = window.setInterval(() => {
      frame += 1;
      const height = Math.sin((frame / 18) * Math.PI) * 78;
      if (frame >= 18) {
        setPlayerY(0);
        setIsJumping(false);
        window.clearInterval(timer);
      } else {
        setPlayerY(Math.max(0, height));
      }
    }, 28);
    return () => window.clearInterval(timer);
  }, [isJumping]);

  useEffect(() => {
    if (!arcadeRunning) return;
    const timer = window.setInterval(() => {
      setObstacleX((prev) => {
        const speed = 7 + Math.min(6, Math.floor(arcadeScore / 30));
        const next = prev - speed;

        if (next >= 58 && next <= 102) {
          if (obstacleKind === 'gawang' && playerY < 30) {
            setArcadeLives((l) => {
              const nl = l - 1;
              if (nl <= 0) {
                setArcadeRunning(false);
                setArcadeOver(true);
                onSaveGameScore('arcade', arcadeScore);
              }
              return nl;
            });
            setObstacleKind(Math.random() > 0.45 ? 'bola' : 'gawang');
            return 540;
          }
          if (obstacleKind === 'bola' && playerY > 25) {
            setArcadeScore((s) => s + 15);
            setObstacleKind(Math.random() > 0.45 ? 'bola' : 'gawang');
            return 540;
          }
        }

        if (next < 20) {
          if (obstacleKind === 'gawang') {
            setArcadeScore((s) => s + 10);
          }
          setObstacleKind(Math.random() > 0.45 ? 'bola' : 'gawang');
          return 540;
        }
        return next;
      });
    }, 35);
    return () => window.clearInterval(timer);
  }, [arcadeRunning, playerY, obstacleKind, arcadeScore, onSaveGameScore]);

  const startArcade = () => {
    setArcadeRunning(true);
    setArcadeOver(false);
    setArcadeScore(0);
    setArcadeLives(3);
    setObstacleX(520);
    setObstacleKind('gawang');
    setPlayerY(0);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Game Edukasi: Arena Gerak Ceria
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Bermain sambil melatih kecepatan berpikir tentang gerak dasar PJOK Kelas 3!
          </p>
        </div>

        <div className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setActiveGame('sort')}
            className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap ${
              activeGame === 'sort'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            1. Pilah Gerak Cepat
          </button>
          <button
            type="button"
            onClick={() => setActiveGame('arcade')}
            className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap ${
              activeGame === 'arcade'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            2. Lompat Gawang &amp; Tangkap Bola
          </button>
        </div>
      </div>

      {activeGame === 'sort' && (
        <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-4 text-sm">
              <span className="font-mono-tabular font-bold text-slate-900 dark:text-white">
                Skor: {sortScore}
              </span>
              <span className="flex items-center gap-1 font-mono-tabular text-amber-600 dark:text-amber-400">
                <Zap className="h-4 w-4" /> Combo ×{sortCombo}
              </span>
              <span className="flex items-center gap-1 font-mono-tabular text-rose-600 dark:text-rose-400">
                <Heart className="h-4 w-4" /> Nyawa: {sortLives}
              </span>
            </div>
            <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
              Rekor Tertinggi: {progress.gameHighScoreSort}
            </span>
          </div>

          {!sortStarted && !sortFinished && (
            <div className="py-10 text-center">
              <Gamepad2 className="mx-auto h-12 w-12 text-sky-600 dark:text-sky-400" />
              <h2 className="font-display mt-3 text-xl font-bold text-slate-900 dark:text-white">
                Siap Memilah 12 Kartu Gerak PJOK?
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
                Tentukan apakah gerakan pada kartu termasuk Lokomotor, Nonlokomotor, Manipulatif, atau Senam Lantai!
              </p>
              <button
                type="button"
                onClick={startSortGame}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
              >
                <Play className="h-4 w-4" />
                <span>Mulai Bermain</span>
              </button>
            </div>
          )}

          {sortStarted && !sortFinished && (
            <div className="mx-auto max-w-2xl space-y-6 py-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-700 dark:bg-slate-800">
                <p className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                  Kartu {sortIndex + 1} dari {SORT_DECK.length}
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                  {SORT_DECK[sortIndex].label}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { id: 'Lokomotor', sub: 'Berpindah tempat' },
                    { id: 'Nonlokomotor', sub: 'Tetap di tempat' },
                    { id: 'Manipulatif', sub: 'Memainkan bola/benda' },
                    { id: 'Senam', sub: 'Keseimbangan & matras' },
                  ] as const
                ).map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => handleSortChoice(btn.id)}
                    className="min-h-[64px] rounded-xl border border-slate-200 bg-white p-3 text-left transition-colors hover:border-sky-500 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-400 dark:hover:bg-sky-950/40"
                  >
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {btn.id}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{btn.sub}</p>
                  </button>
                ))}
              </div>

              {sortFeedback && (
                <p className="rounded-lg bg-slate-100 p-3 text-center text-xs font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                  {sortFeedback}
                </p>
              )}
            </div>
          )}

          {sortFinished && (
            <div className="py-8 text-center">
              <Award className="mx-auto h-12 w-12 text-amber-500" />
              <h2 className="font-display mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                Permainan Selesai!
              </h2>
              <p className="font-mono-tabular mt-2 text-lg font-bold text-sky-700 dark:text-sky-300">
                Skor Akhir Kamu: {sortScore} Poin
              </p>
              {sortFeedback && (
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{sortFeedback}</p>
              )}
              <button
                type="button"
                onClick={startSortGame}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Main Lagi</span>
              </button>
            </div>
          )}
        </section>
      )}

      {activeGame === 'arcade' && (
        <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-4 text-sm">
              <span className="font-mono-tabular font-bold text-slate-900 dark:text-white">
                Skor: {arcadeScore}
              </span>
              <span className="flex items-center gap-1 font-mono-tabular text-rose-600 dark:text-rose-400">
                <Heart className="h-4 w-4" /> Nyawa: {arcadeLives}
              </span>
            </div>
            <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
              Rekor Tertinggi: {progress.gameHighScoreArcade}
            </span>
          </div>

          <div className="mt-4">
            <svg
              viewBox="0 0 560 220"
              onClick={triggerJump}
              className="w-full cursor-pointer rounded-xl border border-slate-200 bg-sky-50 dark:border-slate-700 dark:bg-slate-950"
              role="img"
              aria-label="Arena game lompat gawang dan tangkap bola"
            >
              <rect x="0" y="175" width="560" height="45" className="fill-emerald-500/25" />
              <line x1="0" y1="175" x2="560" y2="175" stroke="#059669" strokeWidth="3" />

              <g transform={`translate(80, ${142 - playerY})`}>
                <circle cx="0" cy="-22" r="11" fill="#f59e0b" />
                <line x1="0" y1="-11" x2="0" y2="16" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
                <line x1="0" y1="16" x2="-8" y2="33" stroke="#0284c7" strokeWidth="5" />
                <line x1="0" y1="16" x2="8" y2="33" stroke="#0284c7" strokeWidth="5" />
              </g>

              {obstacleKind === 'gawang' ? (
                <g transform={`translate(${obstacleX}, 145)`}>
                  <rect x="-12" y="0" width="24" height="6" fill="#dc2626" />
                  <line x1="-10" y1="6" x2="-10" y2="30" stroke="#475569" strokeWidth="4" />
                  <line x1="10" y1="6" x2="10" y2="30" stroke="#475569" strokeWidth="4" />
                </g>
              ) : (
                <g transform={`translate(${obstacleX}, 95)`}>
                  <circle cx="0" cy="0" r="12" fill="#d97706" />
                  <text x="0" y="-17" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300">
                    +15 BOLA
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Cara main: Tekan tombol <strong>Lompat!</strong> atau tombol <strong>Spasi / Panah Atas</strong> untuk melompati gawang kecil (+10) dan menangkap bola melambung (+15)!
            </p>
            <div className="flex gap-2">
              {!arcadeRunning ? (
                <button
                  type="button"
                  onClick={startArcade}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  <Play className="h-4 w-4" />
                  <span>{arcadeOver ? 'Main Lagi' : 'Mulai Lari'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={triggerJump}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-500 px-6 py-2 text-sm font-bold text-slate-950 hover:bg-amber-400"
                >
                  LOMPAT! (Spasi)
                </button>
              )}
            </div>
          </div>

          {arcadeOver && (
            <p className="mt-3 rounded-lg bg-slate-100 p-3 text-center text-sm font-semibold text-slate-900 dark:bg-slate-800 dark:text-white">
              Permainan Berakhir! Skor Akhir: {arcadeScore} Poin.
            </p>
          )}
        </section>
      )}
    </div>
  );
};
