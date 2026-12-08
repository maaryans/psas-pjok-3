import React, { useEffect, useState } from 'react';
import {
  GitBranch,
  Pause,
  Play,
  RotateCcw,
  Sliders,
  StepForward,
  Video,
  Volume2,
  CheckCircle2,
} from 'lucide-react';
import { BAB_FLOWCHARTS, BAB_VIDEOS, BABS } from '../data/curriculum';
import { StudentProgress } from '../types/mpi';
import { speakIndonesian, stopSpeaking } from '../utils/storage';

interface VirtualLabViewProps {
  selectedBabId: string;
  onSelectBab: (babId: string) => void;
  progress: StudentProgress;
  onCompleteLab: (babId: string) => void;
  onCompleteFlowchart: (babId: string) => void;
  onCompleteVideo: (babId: string) => void;
}

export const VirtualLabView: React.FC<VirtualLabViewProps> = ({
  selectedBabId,
  onSelectBab,
  progress,
  onCompleteLab,
  onCompleteFlowchart,
  onCompleteVideo,
}) => {
  const [subMode, setSubMode] = useState<'simulasi' | 'flowchart' | 'video'>('simulasi');

  // Lab 1 State (Lokomotor)
  const [runSpeed, setRunSpeed] = useState<number>(3.5);
  const [trackDistance, setTrackDistance] = useState<number>(15);
  const [lab1Playing, setLab1Playing] = useState<boolean>(false);
  const [lab1Pos, setLab1Pos] = useState<number>(0);

  // Lab 2 State (Nonlokomotor)
  const [armAngle, setArmAngle] = useState<number>(90);
  const [bendAngle, setBendAngle] = useState<number>(0);
  const [countTick, setCountTick] = useState<number>(1);
  const [lab2Playing, setLab2Playing] = useState<boolean>(false);

  // Lab 3 State (Manipulatif)
  const [throwMode, setThrowMode] = useState<'melambung' | 'mendatar' | 'menyusur'>('melambung');
  const [throwPower, setThrowPower] = useState<number>(75);
  const [lab3T, setLab3T] = useState<number>(0);
  const [lab3Playing, setLab3Playing] = useState<boolean>(false);

  // Lab 4 State (Senam)
  const [senamMode, setSenamMode] = useState<'pesawat' | 'kangkang'>('pesawat');
  const [armSpread, setArmSpread] = useState<number>(90);
  const [bodyLean, setBodyLean] = useState<number>(85);
  const [kneeFlexion, setKneeFlexion] = useState<boolean>(true);
  const [kangkangProgress, setKangkangProgress] = useState<number>(0);
  const [lab4Playing, setLab4Playing] = useState<boolean>(false);

  // Flowchart state
  const activeFlowchart = BAB_FLOWCHARTS.find((f) => f.babId === selectedBabId) || BAB_FLOWCHARTS[0];
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  // Video state
  const activeVideo = BAB_VIDEOS.find((v) => v.babId === selectedBabId) || BAB_VIDEOS[0];
  const [videoSlideIdx, setVideoSlideIdx] = useState<number>(0);
  const [videoPlaying, setVideoPlaying] = useState<boolean>(false);
  const [videoSpeed, setVideoSpeed] = useState<number>(1);

  useEffect(() => {
    setActiveStepIdx(0);
    setVideoSlideIdx(0);
    setVideoPlaying(false);
    stopSpeaking();
  }, [selectedBabId]);

  useEffect(() => {
    if (!lab1Playing) return;
    const timer = window.setInterval(() => {
      setLab1Pos((prev) => {
        const next = prev + runSpeed * 0.08;
        if (next >= trackDistance) {
          setLab1Playing(false);
          onCompleteLab('bab1');
          return trackDistance;
        }
        return next;
      });
    }, 50);
    return () => window.clearInterval(timer);
  }, [lab1Playing, runSpeed, trackDistance, onCompleteLab]);

  useEffect(() => {
    if (!lab2Playing) return;
    const timer = window.setInterval(() => {
      setArmAngle((prev) => (prev + 15) % 360);
      setCountTick((prev) => {
        const next = prev >= 16 ? 1 : prev + 1;
        if (next === 16) onCompleteLab('bab2');
        return next;
      });
    }, 260);
    return () => window.clearInterval(timer);
  }, [lab2Playing, onCompleteLab]);

  useEffect(() => {
    if (!lab3Playing) return;
    const timer = window.setInterval(() => {
      setLab3T((prev) => {
        const next = prev + 0.035;
        if (next >= 1) {
          setLab3Playing(false);
          onCompleteLab('bab3');
          return 1;
        }
        return next;
      });
    }, 35);
    return () => window.clearInterval(timer);
  }, [lab3Playing, onCompleteLab]);

  useEffect(() => {
    if (!lab4Playing) return;
    const timer = window.setInterval(() => {
      setKangkangProgress((prev) => {
        const next = prev + 0.03;
        if (next >= 1) {
          setLab4Playing(false);
          onCompleteLab('bab4');
          return 1;
        }
        return next;
      });
    }, 40);
    return () => window.clearInterval(timer);
  }, [lab4Playing, onCompleteLab]);

  useEffect(() => {
    if (!videoPlaying) return;
    const currentSlide = activeVideo.slides[videoSlideIdx];
    const ms = Math.round(((currentSlide?.durationSec || 6) * 1000) / videoSpeed);
    const timer = window.setTimeout(() => {
      if (videoSlideIdx < activeVideo.slides.length - 1) {
        const nextIdx = videoSlideIdx + 1;
        setVideoSlideIdx(nextIdx);
        speakIndonesian(
          activeVideo.slides[nextIdx].narration,
          progress.accessibility.ttsEnabled
        );
      } else {
        setVideoPlaying(false);
        onCompleteVideo(selectedBabId);
      }
    }, ms);
    return () => window.clearTimeout(timer);
  }, [
    videoPlaying,
    videoSlideIdx,
    videoSpeed,
    activeVideo,
    selectedBabId,
    onCompleteVideo,
    progress.accessibility.ttsEnabled,
  ]);

  const activeBab = BABS.find((b) => b.id === selectedBabId) || BABS[0];
  const isBalancedPesawat = armSpread >= 70 && bodyLean >= 70 && bodyLean <= 105;

  const ballX = 60 + lab3T * (280 * (throwPower / 100) + 120);
  const ballY =
    throwMode === 'melambung'
      ? 200 - Math.sin(lab3T * Math.PI) * (120 * (throwPower / 100) + 25)
      : throwMode === 'mendatar'
      ? 145 - Math.sin(lab3T * Math.PI) * 18
      : 220;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Lab Gerak Virtual, Flowchart &amp; Video Belajar
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Bereksperimen dengan simulasi gerak interaktif untuk Bab {activeBab.number}: {activeBab.title}.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          {BABS.map((bab) => (
            <button
              key={bab.id}
              type="button"
              onClick={() => onSelectBab(bab.id)}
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

      <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
        {[
          { id: 'simulasi', label: 'Lab Simulasi Virtual', icon: Sliders },
          { id: 'flowchart', label: 'Flowchart Langkah Gerak', icon: GitBranch },
          { id: 'video', label: 'Video Pembelajaran Animasi', icon: Video },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubMode(tab.id as 'simulasi' | 'flowchart' | 'video')}
              className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                subMode === tab.id
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {subMode === 'simulasi' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="a11y-card rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            {selectedBabId === 'bab1' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Simulasi Lintasan Jalan, Lari &amp; Simpai
                  </span>
                  <span className="font-mono-tabular">
                    Jarak Tempuh: {lab1Pos.toFixed(1)} / {trackDistance} m
                  </span>
                </div>
                <svg
                  viewBox="0 0 560 250"
                  className="w-full rounded-xl border border-slate-200 bg-sky-50 dark:border-slate-700 dark:bg-slate-950"
                  role="img"
                  aria-label="Simulasi lintasan lari membawa simpai"
                >
                  <rect x="0" y="150" width="560" height="100" className="fill-emerald-500/20" />
                  <line x1="40" y1="190" x2="520" y2="190" stroke="#0284c7" strokeWidth="4" strokeDasharray="8 6" />
                  <rect x="38" y="160" width="6" height="45" fill="#dc2626" />
                  <text x="40" y="150" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200">
                    START
                  </text>
                  <rect x="498" y="155" width="8" height="50" fill="#d97706" />
                  <ellipse cx="502" cy="205" rx="18" ry="6" fill="none" stroke="#059669" strokeWidth="4" />
                  <text x="502" y="145" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200">
                    PATOK {trackDistance}m
                  </text>

                  {(() => {
                    const x = 45 + (lab1Pos / trackDistance) * 440;
                    const legSwing = Math.sin(lab1Pos * 2.5) * (runSpeed > 3 ? 14 : 7);
                    return (
                      <g transform={`translate(${x}, 145)`}>
                        <circle cx="0" cy="-22" r="11" fill="#f59e0b" />
                        <line x1="0" y1="-11" x2="0" y2="18" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
                        <line x1="0" y1="-4" x2={legSwing} y2="10" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
                        <line x1="0" y1="-4" x2={-legSwing} y2="10" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
                        <line x1="0" y1="18" x2={-legSwing} y2="42" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
                        <line x1="0" y1="18" x2={legSwing} y2="42" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
                        <circle cx="14" cy="4" r="9" fill="none" stroke="#10b981" strokeWidth="3" />
                      </g>
                    );
                  })()}
                </svg>
              </div>
            )}

            {selectedBabId === 'bab2' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Simulasi Putar Lengan &amp; Meliuk dengan Gelang Raja
                  </span>
                  <span className="font-mono-tabular">
                    Hitungan: {countTick <= 8 ? `1 × ${countTick}` : `2 × ${countTick - 8}`} (Sudut {armAngle}°)
                  </span>
                </div>
                <svg
                  viewBox="0 0 560 250"
                  className="w-full rounded-xl border border-slate-200 bg-emerald-50/40 dark:border-slate-700 dark:bg-slate-950"
                  role="img"
                  aria-label="Simulasi memutar lengan dan meliuk dengan gelang raja"
                >
                  <rect x="0" y="210" width="560" height="40" className="fill-slate-200 dark:fill-slate-800" />
                  <g transform={`translate(280, 145) rotate(${bendAngle}, 0, 25)`}>
                    <circle cx="0" cy="-42" r="14" fill="#f59e0b" />
                    <line x1="0" y1="-28" x2="0" y2="25" stroke="#059669" strokeWidth="8" strokeLinecap="round" />
                    <g transform={`translate(-22, -20) rotate(${armAngle})`}>
                      <line x1="0" y1="0" x2="-38" y2="0" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
                      <circle cx="-42" cy="0" r="10" fill="none" stroke="#d97706" strokeWidth="4" />
                    </g>
                    <g transform={`translate(22, -20) rotate(${-armAngle})`}>
                      <line x1="0" y1="0" x2="38" y2="0" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
                      <circle cx="42" cy="0" r="10" fill="none" stroke="#0284c7" strokeWidth="4" />
                    </g>
                  </g>
                  <line x1="280" y1="170" x2="265" y2="215" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
                  <line x1="280" y1="170" x2="295" y2="215" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
                  <text x="280" y="236" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300">
                    KAKI TETAP DI TEMPAT (NONLOKOMOTOR)
                  </text>
                </svg>
              </div>
            )}

            {selectedBabId === 'bab3' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Simulasi 3 Arah Lempar &amp; Tangkap Bola
                  </span>
                  <span className="font-mono-tabular">
                    Arah: {throwMode.toUpperCase()} · Tenaga: {throwPower}%
                  </span>
                </div>
                <svg
                  viewBox="0 0 560 250"
                  className="w-full rounded-xl border border-slate-200 bg-amber-50/40 dark:border-slate-700 dark:bg-slate-950"
                  role="img"
                  aria-label="Simulasi arah lemparan bola melambung, mendatar, dan menyusur tanah"
                >
                  <rect x="0" y="218" width="560" height="32" className="fill-emerald-500/20" />
                  <circle cx="55" cy="145" r="12" fill="#f59e0b" />
                  <line x1="55" y1="157" x2="55" y2="195" stroke="#0284c7" strokeWidth="7" strokeLinecap="round" />
                  <line x1="55" y1="195" x2="45" y2="220" stroke="#0284c7" strokeWidth="5" />
                  <line x1="55" y1="195" x2="65" y2="220" stroke="#0284c7" strokeWidth="5" />

                  <circle cx="490" cy={throwMode === 'menyusur' ? 175 : 145} r="12" fill="#f59e0b" />
                  <line
                    x1="490"
                    y1={throwMode === 'menyusur' ? 187 : 157}
                    x2="490"
                    y2="215"
                    stroke="#d97706"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />

                  <path
                    d={
                      throwMode === 'melambung'
                        ? `M 60 200 Q 270 ${200 - (140 * (throwPower / 100) + 30)} 475 160`
                        : throwMode === 'mendatar'
                        ? 'M 60 145 Q 270 125 475 145'
                        : 'M 60 218 L 475 218'
                    }
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />

                  <circle cx={Math.min(480, ballX)} cy={ballY} r="11" fill="#dc2626" />
                </svg>
              </div>
            )}

            {selectedBabId === 'bab4' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Simulasi {senamMode === 'pesawat' ? 'Keseimbangan Pesawat Terbang' : 'Lompat Kangkang & Matras'}
                  </span>
                  <span className="font-mono-tabular">
                    {senamMode === 'pesawat'
                      ? isBalancedPesawat
                        ? '● SEIMBANG'
                        : '▲ BELUM STABIL'
                      : kneeFlexion
                      ? '● MENDARAT AMAN (LUTUT MENGEPER)'
                      : '▲ RISIKO CEDERA (LUTUT KAKU)'}
                  </span>
                </div>
                <svg
                  viewBox="0 0 560 250"
                  className="w-full rounded-xl border border-slate-200 bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-950"
                  role="img"
                  aria-label="Simulasi senam keseimbangan pesawat terbang dan lompat kangkang"
                >
                  <rect x="0" y="210" width="560" height="40" className="fill-slate-200 dark:fill-slate-800" />
                  {senamMode === 'pesawat' ? (
                    <g transform="translate(280, 150)">
                      <line x1="0" y1="0" x2="0" y2="60" stroke="#4f46e5" strokeWidth="7" strokeLinecap="round" />
                      <g transform={`rotate(${bodyLean - 90})`}>
                        <line x1="-60" y1="0" x2="55" y2="0" stroke="#4f46e5" strokeWidth="7" strokeLinecap="round" />
                        <circle cx="68" cy="0" r="13" fill="#f59e0b" />
                        <line
                          x1="25"
                          y1="0"
                          x2="25"
                          y2={-armSpread * 0.45}
                          stroke="#0284c7"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                        <line
                          x1="25"
                          y1="0"
                          x2="25"
                          y2={armSpread * 0.45}
                          stroke="#0284c7"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                      </g>
                    </g>
                  ) : (
                    <g>
                      <rect x="210" y="160" width="75" height="50" rx="6" fill="#d97706" />
                      <text x="247" y="190" fontSize="10" fontWeight="700" textAnchor="middle" fill="#ffffff">
                        PETI
                      </text>
                      <rect x="320" y="196" width="160" height="16" rx="4" fill="#0284c7" />
                      <text x="400" y="226" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300">
                        MATRAS PENGAMAN
                      </text>
                      {(() => {
                        const jx = 90 + kangkangProgress * 300;
                        const jy = 175 - Math.sin(kangkangProgress * Math.PI) * 75;
                        const landed = kangkangProgress >= 0.95;
                        return (
                          <g transform={`translate(${jx}, ${jy})`}>
                            <circle cx="0" cy="-28" r="11" fill="#f59e0b" />
                            <line x1="0" y1="-17" x2="0" y2="8" stroke="#4f46e5" strokeWidth="6" />
                            {landed && kneeFlexion ? (
                              <>
                                <polyline points="0,8 -10,20 -4,30" fill="none" stroke="#4f46e5" strokeWidth="5" />
                                <polyline points="0,8 10,20 4,30" fill="none" stroke="#4f46e5" strokeWidth="5" />
                              </>
                            ) : (
                              <>
                                <line x1="0" y1="8" x2="-16" y2="28" stroke="#4f46e5" strokeWidth="5" />
                                <line x1="0" y1="8" x2="16" y2="28" stroke="#4f46e5" strokeWidth="5" />
                              </>
                            )}
                          </g>
                        );
                      })()}
                    </g>
                  )}
                </svg>
              </div>
            )}
          </div>

          <div className="a11y-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            {selectedBabId === 'bab1' && (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Kontrol Gerak Lokomotor
                </h3>
                <div>
                  <label htmlFor="lab1-speed" className="flex justify-between text-xs font-medium">
                    <span>Kecepatan Gerak: {runSpeed <= 2.2 ? 'Berjalan' : 'Berlari'}</span>
                    <span className="font-mono-tabular">{runSpeed.toFixed(1)} m/dtk</span>
                  </label>
                  <input
                    id="lab1-speed"
                    type="range"
                    min="1.5"
                    max="6"
                    step="0.5"
                    value={runSpeed}
                    onChange={(e) => setRunSpeed(Number(e.target.value))}
                    className="mt-1 w-full accent-sky-600"
                  />
                </div>
                <div>
                  <label htmlFor="lab1-dist" className="flex justify-between text-xs font-medium">
                    <span>Jarak Lintasan ke Patok Simpai</span>
                    <span className="font-mono-tabular">{trackDistance} meter</span>
                  </label>
                  <input
                    id="lab1-dist"
                    type="range"
                    min="5"
                    max="20"
                    step="5"
                    value={trackDistance}
                    onChange={(e) => {
                      setTrackDistance(Number(e.target.value));
                      setLab1Pos(0);
                    }}
                    className="mt-1 w-full accent-sky-600"
                  />
                </div>
                <p className="rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  Estimasi waktu tempuh pada jarak {trackDistance} meter:{' '}
                  <strong className="font-mono-tabular">{(trackDistance / runSpeed).toFixed(1)} detik</strong>.
                  Pada Modul Hal. 13, lomba simpai menggunakan jarak 15 meter dan memasukkan simpai mulai dari kaki!
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (lab1Pos >= trackDistance) setLab1Pos(0);
                      setLab1Playing((p) => !p);
                    }}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
                  >
                    {lab1Playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    <span>{lab1Playing ? 'Jeda' : 'Mulai Lari'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLab1Playing(false);
                      setLab1Pos(0);
                    }}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold dark:border-slate-700"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            )}

            {selectedBabId === 'bab2' && (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Kontrol Gerak Nonlokomotor
                </h3>
                <div>
                  <label htmlFor="lab2-arm" className="flex justify-between text-xs font-medium">
                    <span>Sudut Putar Lengan (Gelang Raja)</span>
                    <span className="font-mono-tabular">{armAngle}°</span>
                  </label>
                  <input
                    id="lab2-arm"
                    type="range"
                    min="0"
                    max="360"
                    step="15"
                    value={armAngle}
                    onChange={(e) => setArmAngle(Number(e.target.value))}
                    className="mt-1 w-full accent-emerald-600"
                  />
                </div>
                <div>
                  <label htmlFor="lab2-bend" className="flex justify-between text-xs font-medium">
                    <span>Liukan Sendi Pinggang (Kiri ↔ Kanan)</span>
                    <span className="font-mono-tabular">{bendAngle}°</span>
                  </label>
                  <input
                    id="lab2-bend"
                    type="range"
                    min="-30"
                    max="30"
                    step="5"
                    value={bendAngle}
                    onChange={(e) => setBendAngle(Number(e.target.value))}
                    className="mt-1 w-full accent-emerald-600"
                  />
                </div>
                <p className="rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  Perhatikan kaki anak pada layar: meskipun lengan berputar dan pinggang meliuk dengan hitungan 2 × 8,
                  kaki tetap berpijak di tempat. Inilah ciri gerak <strong>nonlokomotor</strong>!
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setLab2Playing((p) => !p)}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    {lab2Playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    <span>{lab2Playing ? 'Jeda Hitungan' : 'Putar Otomatis 2×8'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLab2Playing(false);
                      setArmAngle(90);
                      setBendAngle(0);
                      setCountTick(1);
                    }}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold dark:border-slate-700"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            )}

            {selectedBabId === 'bab3' && (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Kontrol Arah Lemparan Bola
                </h3>
                <div>
                  <span className="mb-1.5 block text-xs font-medium">Pilih Arah Datang Bola:</span>
                  <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                    {(
                      [
                        { id: 'melambung', label: 'Melambung' },
                        { id: 'mendatar', label: 'Mendatar' },
                        { id: 'menyusur', label: 'Menyusur' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setThrowMode(m.id);
                          setLab3T(0);
                          setLab3Playing(false);
                        }}
                        className={`rounded-md py-1.5 text-xs font-semibold ${
                          throwMode === m.id
                            ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="lab3-power" className="flex justify-between text-xs font-medium">
                    <span>Kekuatan Lemparan (Tepat Sasaran)</span>
                    <span className="font-mono-tabular">{throwPower}%</span>
                  </label>
                  <input
                    id="lab3-power"
                    type="range"
                    min="40"
                    max="100"
                    step="5"
                    value={throwPower}
                    onChange={(e) => {
                      setThrowPower(Number(e.target.value));
                      setLab3T(0);
                    }}
                    className="mt-1 w-full accent-amber-600"
                  />
                </div>
                <p className="rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {throwMode === 'melambung' &&
                    'Bola melambung membentuk lengkungan tinggi ke atas. Bagus untuk operan jauh!'}
                  {throwMode === 'mendatar' &&
                    'Bola mendatar meluncur setinggi dada. Penangkap membuka dan melemaskan kedua telapak tangan.'}
                  {throwMode === 'menyusur' &&
                    'Bola menyusur tanah menggelinding di rumput. Penangkap menekuk kaki kiri dan menempelkan lutut kanan ke tanah!'}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setLab3T(0);
                      setLab3Playing(true);
                    }}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700"
                  >
                    <Play className="h-4 w-4" />
                    <span>Lempar Bola!</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLab3Playing(false);
                      setLab3T(0);
                    }}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold dark:border-slate-700"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            )}

            {selectedBabId === 'bab4' && (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Kontrol Senam Lantai
                </h3>
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setSenamMode('pesawat')}
                    className={`rounded-md py-1.5 text-xs font-semibold ${
                      senamMode === 'pesawat'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Pesawat Terbang
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSenamMode('kangkang');
                      setKangkangProgress(0);
                    }}
                    className={`rounded-md py-1.5 text-xs font-semibold ${
                      senamMode === 'kangkang'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Lompat Kangkang
                  </button>
                </div>

                {senamMode === 'pesawat' ? (
                  <>
                    <div>
                      <label htmlFor="lab4-arms" className="flex justify-between text-xs font-medium">
                        <span>Rentangan Kedua Lengan ke Samping</span>
                        <span className="font-mono-tabular">{armSpread}%</span>
                      </label>
                      <input
                        id="lab4-arms"
                        type="range"
                        min="10"
                        max="100"
                        step="10"
                        value={armSpread}
                        onChange={(e) => {
                          setArmSpread(Number(e.target.value));
                          onCompleteLab('bab4');
                        }}
                        className="mt-1 w-full accent-indigo-600"
                      />
                    </div>
                    <div>
                      <label htmlFor="lab4-lean" className="flex justify-between text-xs font-medium">
                        <span>Kemiringan Badan &amp; Kaki Belakang</span>
                        <span className="font-mono-tabular">{bodyLean}°</span>
                      </label>
                      <input
                        id="lab4-lean"
                        type="range"
                        min="30"
                        max="120"
                        step="5"
                        value={bodyLean}
                        onChange={(e) => {
                          setBodyLean(Number(e.target.value));
                          onCompleteLab('bab4');
                        }}
                        className="mt-1 w-full accent-indigo-600"
                      />
                    </div>
                    <p className="rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      Rentangkan tangan minimal 70% dan bungkukkan badan sejajar (70°–105°) agar sikap pesawat terbang tetap seimbang!
                    </p>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                      <span className="text-xs font-medium">Mendarat dengan Lutut Mengeper</span>
                      <button
                        type="button"
                        onClick={() => setKneeFlexion((k) => !k)}
                        className={`rounded-md px-3 py-1 text-xs font-semibold ${
                          kneeFlexion
                            ? 'bg-emerald-600 text-white'
                            : 'bg-rose-600 text-white'
                        }`}
                      >
                        {kneeFlexion ? 'Aktif (Aman)' : 'Kaku (Bahaya)'}
                      </button>
                    </div>
                    <p className="rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      Sesuai Modul Hal. 34 C No. 2 &amp; Hal. 58 No. 8, lompat melewati peti rendah wajib mendarat di matras dengan kedua kaki dan lutut mengeper.
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setKangkangProgress(0);
                          setLab4Playing(true);
                        }}
                        className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                      >
                        <Play className="h-4 w-4" />
                        <span>Lompat Peti!</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setLab4Playing(false);
                          setKangkangProgress(0);
                        }}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold dark:border-slate-700"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Status Lab Bab {activeBab.number}:{' '}
              <strong className={progress.completedLabs.includes(selectedBabId) ? 'text-emerald-600 dark:text-emerald-400' : ''}>
                {progress.completedLabs.includes(selectedBabId) ? 'Sudah Dicoba ✓ (+30 XP)' : 'Coba jalankan simulasi sampai selesai'}
              </strong>
            </div>
          </div>
        </div>
      )}

      {subMode === 'flowchart' && (
        <div className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {activeFlowchart.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {activeFlowchart.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onCompleteFlowchart(selectedBabId)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                progress.completedFlowcharts.includes(selectedBabId)
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {progress.completedFlowcharts.includes(selectedBabId)
                  ? 'Alur Dipahami ✓'
                  : 'Tandai Paham Alur'}
              </span>
            </button>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-4">
            {activeFlowchart.steps.map((step, idx) => {
              const isSelected = idx === activeStepIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setActiveStepIdx(idx);
                    if (idx === activeFlowchart.steps.length - 1) {
                      onCompleteFlowchart(selectedBabId);
                    }
                  }}
                  className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-sky-600 bg-sky-50 shadow-sm dark:border-sky-400 dark:bg-sky-950/50'
                      : 'border-slate-200 hover:border-sky-300 dark:border-slate-800 dark:hover:border-slate-700'
                  }`}
                >
                  <div>
                    <span className="font-mono-tabular text-xs font-bold text-sky-700 dark:text-sky-300">
                      Tahap {step.stepNumber}
                    </span>
                    <h3 className="font-display mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {step.cue}
                  </p>
                </button>
              );
            })}
          </div>

          {activeFlowchart.steps[activeStepIdx] && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Detail Tahap {activeFlowchart.steps[activeStepIdx].stepNumber}:{' '}
                  {activeFlowchart.steps[activeStepIdx].title}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    speakIndonesian(
                      `${activeFlowchart.steps[activeStepIdx].title}. ${activeFlowchart.steps[activeStepIdx].bodyPosition}`,
                      progress.accessibility.ttsEnabled
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Bacakan</span>
                </button>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-xs font-bold text-sky-700 dark:text-sky-300">
                    Posisi Tubuh yang Benar
                  </p>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                    {activeFlowchart.steps[activeStepIdx].bodyPosition}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Tips Keselamatan
                  </p>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                    {activeFlowchart.steps[activeStepIdx].safetyTip}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-rose-700 dark:text-rose-300">
                    Kesalahan yang Harus Dihindari
                  </p>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                    {activeFlowchart.steps[activeStepIdx].commonError}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subMode === 'video' && (
        <div className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {activeVideo.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {activeVideo.teacherNote}
              </p>
            </div>
            <span className="font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400">
              Adegan {videoSlideIdx + 1} / {activeVideo.slides.length}
            </span>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-white dark:border-slate-700">
            <div className="relative flex min-h-[260px] flex-col items-center justify-center p-6 text-center">
              <img
                src={activeBab.imageUrl}
                alt={activeVideo.slides[videoSlideIdx].title}
                referrerPolicy="no-referrer"
                className="h-44 w-auto rounded-xl object-cover shadow-md"
              />
              <h3 className="font-display mt-4 text-xl font-bold text-white">
                {activeVideo.slides[videoSlideIdx].title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200">
                {activeVideo.slides[videoSlideIdx].narration}
              </p>
              <p className="mt-3 text-xs font-semibold text-sky-300">
                {activeVideo.slides[videoSlideIdx].keyTip}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-950 px-4 py-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const nextPlay = !videoPlaying;
                    setVideoPlaying(nextPlay);
                    if (nextPlay) {
                      speakIndonesian(
                        activeVideo.slides[videoSlideIdx].narration,
                        progress.accessibility.ttsEnabled
                      );
                    } else {
                      stopSpeaking();
                    }
                  }}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-500"
                >
                  {videoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{videoPlaying ? 'Jeda' : 'Putar'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (videoSlideIdx + 1) % activeVideo.slides.length;
                    setVideoSlideIdx(nextIdx);
                    if (nextIdx === activeVideo.slides.length - 1) {
                      onCompleteVideo(selectedBabId);
                    }
                    speakIndonesian(
                      activeVideo.slides[nextIdx].narration,
                      progress.accessibility.ttsEnabled
                    );
                  }}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
                >
                  <StepForward className="h-4 w-4" />
                  <span>Adegan Berikutnya</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Kecepatan:</span>
                {[0.75, 1, 1.25].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setVideoSpeed(spd)}
                    className={`rounded px-2 py-1 text-xs font-mono-tabular ${
                      videoSpeed === spd
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
