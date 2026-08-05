import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Box,
  Compass,
  ShieldAlert,
  Thermometer,
  Zap,
  Activity,
  Maximize2,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Film,
  Radio,
  CheckCircle2,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import { BaseShape, TerrainType } from '../types';
import { BASE_SHAPES, TERRAINS } from '../data/marsData';

interface BuiltIn3dViewerModalProps {
  baseShape: BaseShape;
  terrain: TerrainType;
  isOpen: boolean;
  onClose: () => void;
}

export const BuiltIn3dViewerModal: React.FC<BuiltIn3dViewerModalProps> = ({
  baseShape,
  terrain,
  isOpen,
  onClose,
}) => {
  // Mode Selection: 'cinematic' (Video/Realistic HQ Dome Animation) or '3d-vector' (Interactive 3D Angle)
  const [viewMode, setViewMode] = useState<'cinematic' | '3d-vector'>('cinematic');

  // 3D rotation and pitch angles for vector mode
  const [rotation, setRotation] = useState<number>(35);
  const [pitch, setPitch] = useState<number>(20);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [activeLayer, setActiveLayer] = useState<'exterior' | 'interior' | 'shield'>('exterior');

  // Sound and simulation states
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Progressive inflation animation state (0% to 100%)
  const [inflationLevel, setInflationLevel] = useState<number>(0);

  // Real-time environmental parameters
  const [temperature, setTemperature] = useState<number>(-85); // °C
  const [radiation, setRadiation] = useState<number>(32); // µSv/h
  const [isLiveSync, setIsLiveSync] = useState<boolean>(true);

  // Safeguard thresholds
  const RAD_THRESHOLD = 25; // µSv/h
  const TEMP_THRESHOLD = -80; // °C

  // Calculated Alert status
  const isRadAlert = radiation > RAD_THRESHOLD;
  const isTempAlert = temperature < TEMP_THRESHOLD;
  const isAlertActive = isRadAlert || isTempAlert;

  // Manual or automatic inflation trigger
  const [manualInflate, setManualInflate] = useState<boolean>(false);
  const isShieldInflated = isAlertActive || manualInflate;

  const shapeInfo = BASE_SHAPES[baseShape];
  const terrainInfo = TERRAINS[terrain];

  // Audio Alarm Synth helper
  const playAlertSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) {
      // Audio fallback
    }
  };

  // Progressive Smooth Inflation Loop (Grows smoothly until 100% capacity, then STOPS)
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isShieldInflated) {
      playAlertSound();
      timer = setInterval(() => {
        setInflationLevel((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            return 100; // Locks at 100% protective expansion limit!
          }
          return Math.min(100, prev + 2.5); // Smooth 3D inflation step
        });
      }, 40);
    } else {
      // Smooth deflation back to normal uninflated dome state
      timer = setInterval(() => {
        setInflationLevel((prev) => {
          if (prev <= 0) {
            clearInterval(timer);
            return 0;
          }
          return Math.max(0, prev - 3.5);
        });
      }, 40);
    }
    return () => clearInterval(timer);
  }, [isShieldInflated]);

  // Optional auto-rotation loop for 3D Vector mode
  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, [autoRotate]);

  // Live Mars weather fluctuation stream simulation
  useEffect(() => {
    if (!isLiveSync) return;
    const interval = setInterval(() => {
      setTemperature((prev) => {
        const delta = (Math.random() - 0.5) * 1.5;
        const next = prev + delta;
        return Math.min(-30, Math.max(-125, Math.round(next * 10) / 10));
      });
      setRadiation((prev) => {
        const delta = (Math.random() - 0.48) * 1.2;
        const next = prev + delta;
        return Math.min(80, Math.max(10, Math.round(next * 10) / 10));
      });
    }, 1800);
    return () => clearInterval(interval);
  }, [isLiveSync]);

  if (!isOpen) return null;

  // Internal climate telemetry calculations
  const internalTemp = isShieldInflated ? 21.5 : Math.max(5, Math.round(21.5 + (temperature + 80) * 0.2));
  const radiationBlocked = isShieldInflated ? 99.4 : Math.min(95, Math.round(85 + (shapeInfo.durability - 80) * 0.4));

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-6xl bg-[#020617] border border-navy-700 rounded-3xl shadow-[0_0_50px_rgba(125,211,252,0.15)] overflow-hidden flex flex-col my-auto max-h-[94vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-slate-900 border-b border-navy-700 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-aqua/10 text-aqua border border-aqua/30">
              <Box className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white font-michroma">
                  AQUA-T 화성 기지 3D 시뮬레이터
                </h3>
                <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold bg-aqua/20 text-aqua border border-aqua/30 rounded-full">
                  HQ VIDEO SIMULATOR
                </span>
              </div>
              <p className="text-xs text-slate-400">
                선택 기지: <strong className="text-aqua">{shapeInfo.name}</strong> | 착륙 지형: <strong className="text-aqua">{terrainInfo.name.split(' ')[0]}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* View Mode Toggle Buttons */}
            <div className="flex items-center bg-navy-900 border border-navy-700 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setViewMode('cinematic')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'cinematic'
                    ? 'bg-aqua text-slate-950 font-extrabold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>시네마틱 돔 모드</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('3d-vector')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === '3d-vector'
                    ? 'bg-aqua text-slate-950 font-extrabold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>3D 레이어 모델</span>
              </button>
            </div>

            {/* Mute/Unmute Audio */}
            <button
              type="button"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                soundEnabled
                  ? 'bg-navy-800 text-aqua border-navy-700'
                  : 'bg-slate-900 text-slate-500 border-navy-800'
              }`}
              title={soundEnabled ? '경보음 켜짐' : '경보음 음소거'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-navy-800 hover:bg-slate-800 text-slate-300 hover:text-white border border-navy-700 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Content View */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left Viewport Stage (8 cols) */}
          <div className="lg:col-span-8 bg-[#02050f] relative p-4 sm:p-6 flex flex-col items-center justify-center min-h-[440px] lg:min-h-[540px] overflow-hidden select-none">
            
            {/* --- MODE 1: HQ CINEMATIC DOME VIDEO ANIMATION MODE (Replicating User's Video Scene) --- */}
            {viewMode === 'cinematic' ? (
              <div className="relative w-full h-full max-w-2xl aspect-[16/10] bg-[#070b19] rounded-2xl border border-navy-700 overflow-hidden shadow-2xl flex flex-col items-center justify-center">
                {/* Background Command Center Room Simulation */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#030712] to-black opacity-95" />

                {/* Command Center Background Monitor Screens */}
                <div className="absolute inset-0 opacity-20 pointer-events-none grid grid-cols-4 gap-2 p-4">
                  <div className="border border-sky-500/40 rounded p-2 bg-sky-950/30 flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-sky-400">RADAR 01</span>
                    <div className="w-full h-1 bg-sky-500/50 animate-pulse" />
                  </div>
                  <div className="border border-sky-500/40 rounded p-2 bg-sky-950/30 flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-sky-400">ATMOSPHERE</span>
                    <div className="w-full h-1 bg-sky-500/50 animate-pulse" />
                  </div>
                  <div className="border border-sky-500/40 rounded p-2 bg-sky-950/30 flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-sky-400">THERMAL</span>
                    <div className="w-full h-1 bg-sky-500/50 animate-pulse" />
                  </div>
                  <div className="border border-sky-500/40 rounded p-2 bg-sky-950/30 flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-sky-400">SHIELD LVL</span>
                    <div className="w-full h-1 bg-sky-500/50 animate-pulse" />
                  </div>
                </div>

                {/* Speed Lines Effect when Inflating */}
                {inflationLevel > 0 && inflationLevel < 100 && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 opacity-70">
                    <div className="w-full h-full bg-[radial-gradient(circle,_transparent_30%,_rgba(56,189,248,0.25)_90%)] animate-ping" />
                  </div>
                )}

                {/* Pressure Steam Vents from Platform Base when inflating */}
                {inflationLevel > 0 && (
                  <div className="absolute bottom-12 inset-x-12 h-16 pointer-events-none z-15 flex justify-between items-end opacity-80">
                    <div className="w-24 h-12 bg-gradient-to-t from-white/30 via-sky-300/20 to-transparent blur-md rounded-full animate-bounce" />
                    <div className="w-28 h-14 bg-gradient-to-t from-white/30 via-sky-300/20 to-transparent blur-md rounded-full animate-bounce delay-100" />
                  </div>
                )}

                {/* Interactive Sci-Fi Metallic Dome Render Matching Video Frame */}
                <div className="relative z-10 w-full max-w-[420px] aspect-square flex flex-col items-center justify-end pb-8">
                  {/* Top Red Beacon Alarm Light */}
                  <div className="relative flex flex-col items-center z-30 mb-[-6px]">
                    {/* Glowing Flare Halo on Hazard */}
                    {isAlertActive && (
                      <div className="absolute -top-6 w-20 h-20 bg-red-500 rounded-full blur-xl animate-ping opacity-75" />
                    )}
                    <div
                      className={`w-10 h-10 rounded-t-xl border-2 transition-all duration-300 shadow-2xl flex items-center justify-center ${
                        isAlertActive
                          ? 'bg-red-600 border-red-300 shadow-[0_0_35px_#ef4444] animate-pulse'
                          : 'bg-slate-800 border-slate-600 shadow-inner'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full ${
                          isAlertActive ? 'bg-amber-300 animate-ping' : 'bg-red-900/60'
                        }`}
                      />
                    </div>
                    {/* Beacon Base Stand */}
                    <div className="w-14 h-2.5 bg-slate-900 border border-slate-700 rounded-sm" />
                  </div>

                  {/* Metallic Sci-Fi Dome Hull with Smooth Progressive 3D Inflation Scaling */}
                  <div
                    style={{
                      transform: `scale(${1 + (inflationLevel / 100) * 0.32})`,
                      transformOrigin: 'bottom center',
                    }}
                    className="relative w-[310px] h-[210px] transition-transform duration-100 ease-out flex items-end justify-center"
                  >
                    {/* Main Dome Body Frame matching user video photo */}
                    <svg viewBox="0 0 300 200" className="w-full h-full overflow-visible drop-shadow-2xl">
                      <defs>
                        {/* Metallic Panel Gradient */}
                        <linearGradient id="metallicGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#94a3b8" />
                          <stop offset="40%" stopColor="#475569" />
                          <stop offset="70%" stopColor="#334155" />
                          <stop offset="100%" stopColor="#0f172a" />
                        </linearGradient>

                        {/* Inflated Thermal Energy Grid Lines Gradient */}
                        <linearGradient id="thermalGridGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#ff7800" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8" />
                        </linearGradient>

                        {/* Outer Protective Force Field Glow */}
                        <radialGradient id="shieldAura" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.5" />
                          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.1" />
                        </radialGradient>
                      </defs>

                      {/* Inflated Energy Insulation Grid Lines Overlay (Fills on hazard) */}
                      {inflationLevel > 0 && (
                        <path
                          d="M 10 180 A 140 140 0 0 1 290 180 Z"
                          fill="url(#shieldAura)"
                          stroke="url(#thermalGridGrad)"
                          strokeWidth={2 + (inflationLevel / 100) * 3}
                          strokeDasharray="6 3"
                          className="animate-pulse"
                        />
                      )}

                      {/* Base Geodesic Dome Panel Shell */}
                      <path
                        d="M 20 180 A 130 130 0 0 1 280 180 Z"
                        fill="url(#metallicGrad)"
                        stroke={isAlertActive ? '#ef4444' : '#38bdf8'}
                        strokeWidth="3.5"
                      />

                      {/* Sci-Fi Panel Seams & Metallic Ribs */}
                      <path d="M 20 180 L 150 50 L 280 180" stroke="#1e293b" strokeWidth="3" />
                      <path d="M 60 180 L 150 50 L 240 180" stroke="#0f172a" strokeWidth="2.5" />
                      <path d="M 60 120 Q 150 90 240 120" fill="none" stroke="#64748b" strokeWidth="2" />
                      <path d="M 40 150 Q 150 120 260 150" fill="none" stroke="#475569" strokeWidth="2" />

                      {/* Glowing Orange Thermal Grid Lines overlay on the panels when inflated */}
                      {inflationLevel > 0 && (
                        <g opacity={inflationLevel / 100}>
                          <path d="M 60 120 Q 150 90 240 120" fill="none" stroke="#f97316" strokeWidth="3" />
                          <path d="M 40 150 Q 150 120 260 150" fill="none" stroke="#f97316" strokeWidth="3" />
                          <circle cx="150" cy="100" r="8" fill="#f59e0b" className="animate-ping" />
                        </g>
                      )}

                      {/* Main Entry Airock Door */}
                      <rect x="125" y="130" width="50" height="50" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
                      <rect x="135" y="140" width="30" height="40" rx="4" fill="#020617" stroke="#0284c7" strokeWidth="1.5" />
                    </svg>
                  </div>

                  {/* Heavy Platform Base Ring */}
                  <div className="w-[360px] h-10 bg-slate-900 border-2 border-slate-700 rounded-b-2xl shadow-2xl flex items-center justify-between px-6 z-20">
                    <div className="w-8 h-2 bg-amber-500 rounded-full animate-pulse" />
                    <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                      AQUA-T MARS BASE SIMULATOR PLATFORM
                    </span>
                    <div className="w-8 h-2 bg-amber-500 rounded-full animate-pulse" />
                  </div>
                </div>

                {/* Flashing RED "WARNING" Banner matching user's video screenshot! */}
                {isAlertActive && (
                  <div className="absolute bottom-6 z-30 px-8 py-2 rounded-xl bg-red-600/90 border-2 border-red-300 text-white font-extrabold text-base tracking-widest font-mono shadow-[0_0_30px_#ef4444] animate-bounce flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-300 animate-ping" />
                    <span>WARNING : HAZARD THRESHOLD EXCEEDED</span>
                    <AlertTriangle className="w-5 h-5 text-amber-300 animate-ping" />
                  </div>
                )}
              </div>
            ) : (
              /* --- MODE 2: INTERACTIVE 3D VECTOR MODEL MODE --- */
              <div className="relative w-full h-full max-w-lg aspect-square flex items-center justify-center">
                <svg
                  viewBox="-160 -160 320 320"
                  className="w-full h-full max-w-[360px] max-h-[360px]"
                  style={{ transform: `rotateY(${rotation}deg) rotateX(${pitch}deg)` }}
                >
                  <ellipse
                    cx="0"
                    cy="85"
                    rx={100 + (inflationLevel / 100) * 35}
                    ry={32 + (inflationLevel / 100) * 12}
                    fill="#000000"
                    opacity="0.65"
                  />

                  <g style={{ transform: `scale(${1 + (inflationLevel / 100) * 0.35})`, transformOrigin: '0px 70px' }}>
                    <path
                      d="M -90,70 A 90,90 0 0,1 90,70 Z"
                      fill="url(#domeGradientModal)"
                      stroke={isAlertActive ? '#ef4444' : '#7dd3fc'}
                      strokeWidth="3"
                    />
                  </g>

                  <defs>
                    <linearGradient id="domeGradientModal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#020617" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            )}

            {/* Live Inflation Telemetry Status Header Overlay */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs z-20">
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1.5 rounded-xl font-mono font-bold border shadow-md flex items-center gap-1.5 ${
                  isAlertActive
                    ? 'bg-red-500/20 text-red-300 border-red-500/50'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                }`}>
                  <Activity className="w-4 h-4 animate-pulse" />
                  {isAlertActive ? '위험 감지: 자동 자율 부풀림 가동' : '정상 상태: 기본 Compact 돔 상태'}
                </span>

                {inflationLevel > 0 && (
                  <span className="px-3 py-1.5 rounded-xl bg-aqua/20 border border-aqua/60 text-aqua font-mono font-bold">
                    팽창률: {Math.round(inflationLevel)}% {inflationLevel === 100 ? '(차폐 기준 도달 - 팽창 정지)' : ''}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Environmental Simulation Dashboard Controls (4 cols) */}
          <div className="lg:col-span-4 bg-slate-950 border-t lg:border-t-0 lg:border-l border-navy-700 p-5 space-y-5 overflow-y-auto">
            <div>
              <h4 className="text-xs font-bold text-white font-mono uppercase tracking-widest flex items-center gap-2 border-b border-navy-700 pb-2">
                <Activity className="w-4 h-4 text-aqua" />
                화성 환경 파라미터 조절기
              </h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                슬라이더를 조절하여 기온이 <strong className="text-cyan-300">-80°C 미만</strong>으로 떨어지거나, 방사능이 <strong className="text-amber-300">25 µSv/h 초과</strong> 시 돔 기지가 경고 신호와 함께 자동으로 부풀어오르는 반응을 확인하세요.
              </p>
            </div>

            {/* Environmental Sliders */}
            <div className="space-y-4">
              {/* Temperature Slider */}
              <div className="p-3.5 rounded-xl bg-navy-900/60 border border-navy-700 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-slate-200">
                    <Thermometer className={`w-4 h-4 ${isTempAlert ? 'text-cyan-400 animate-pulse' : 'text-amber-400'}`} />
                    화성 기온 (-125°C ~ -30°C)
                  </span>
                  <span className={`font-mono text-sm ${isTempAlert ? 'text-cyan-400 font-extrabold' : 'text-slate-200'}`}>
                    {temperature}°C
                  </span>
                </div>
                <input
                  type="range"
                  min={-125}
                  max={-30}
                  step={1}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full h-2 bg-navy-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>-125°C (극저온 한파)</span>
                  <span className="text-cyan-400 font-bold">경고 기준: -80°C</span>
                  <span>-30°C (온난)</span>
                </div>
              </div>

              {/* Radiation Slider */}
              <div className="p-3.5 rounded-xl bg-navy-900/60 border border-navy-700 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-slate-200">
                    <Zap className={`w-4 h-4 ${isRadAlert ? 'text-amber-400 animate-pulse' : 'text-aqua'}`} />
                    방사능/자외선 (10 ~ 80 µSv/h)
                  </span>
                  <span className={`font-mono text-sm ${isRadAlert ? 'text-amber-400 font-extrabold' : 'text-slate-200'}`}>
                    {radiation} µSv/h
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={80}
                  step={1}
                  value={radiation}
                  onChange={(e) => setRadiation(Number(e.target.value))}
                  className="w-full h-2 bg-navy-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>10 µSv/h (안전)</span>
                  <span className="text-amber-400 font-bold">경고 기준: 25 µSv/h</span>
                  <span>80 µSv/h (위험)</span>
                </div>
              </div>
            </div>

            {/* Quick Test Force Buttons */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setManualInflate(!manualInflate)}
                className={`w-full py-2.5 rounded-xl text-xs font-mono font-bold transition-all border flex items-center justify-center gap-2 cursor-pointer ${
                  manualInflate
                    ? 'bg-aqua text-slate-950 border-aqua shadow-[0_0_15px_rgba(125,211,252,0.3)]'
                    : 'bg-navy-800 text-slate-200 border-navy-700 hover:bg-slate-800'
                }`}
              >
                <Maximize2 className="w-4 h-4" />
                <span>{manualInflate ? '수동 부풀림 해제 (기본 돔)' : '수동 부풀림(Inflation) 테스트 강제 실행'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTemperature(-50);
                  setRadiation(15);
                  setManualInflate(false);
                }}
                className="w-full py-2 rounded-xl bg-navy-900 hover:bg-slate-800 text-slate-300 text-xs font-mono border border-navy-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-aqua" />
                <span>안전 환경 초기화 (-50°C / 15 µSv/h)</span>
              </button>
            </div>

            {/* Telemetry Display */}
            <div className="space-y-3 pt-2 border-t border-navy-700">
              <h5 className="text-xs font-bold text-slate-200 font-mono uppercase tracking-wider flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-emerald-400" />
                기지 자율 실시간 반응 텔레메트리
              </h5>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-navy-900 border border-navy-700">
                  <span className="text-slate-400 text-[10px]">내부 유지 온도</span>
                  <div className="text-sm font-bold text-emerald-400 font-mono mt-0.5">
                    {internalTemp}°C (쾌적)
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-navy-900 border border-navy-700">
                  <span className="text-slate-400 text-[10px]">방사능/자외선 차폐률</span>
                  <div className="text-sm font-bold text-aqua font-mono mt-0.5">
                    {radiationBlocked}%
                  </div>
                </div>
              </div>

              {/* Status Explanation Box */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-navy-700 text-[11px] font-mono leading-relaxed space-y-1">
                {isShieldInflated ? (
                  <p className="text-amber-300 font-bold">
                    ⚠️ [위험 수치 감지] 상부 경고등 점등 및 WARNING 배너 출력! 기지 외벽이 자율 팽창하여 극저온 단열층 및 방사능 반사 그리드를 형성하였습니다.
                  </p>
                ) : (
                  <p className="text-emerald-400">
                    ✅ [정상 환경] 기온 및 방사능 수치가 안전 기준 내입니다. 돔 기지가 컴팩트 기본 형태로 보존 중입니다.
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-navy-800 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-navy-700 transition-all cursor-pointer"
            >
              시뮬레이터 닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
