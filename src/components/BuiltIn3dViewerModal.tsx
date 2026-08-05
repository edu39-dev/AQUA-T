import React, { useState, useEffect } from 'react';
import { X, RotateCcw, Box, Eye, Layers, ShieldCheck, Sun, Compass } from 'lucide-react';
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
  onClose
}) => {
  const [rotation, setRotation] = useState<number>(0);
  const [activeLayer, setActiveLayer] = useState<'exterior' | 'interior' | 'lifesupport'>('exterior');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const shapeInfo = BASE_SHAPES[baseShape];
  const terrainInfo = TERRAINS[terrain];

  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 1) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, [autoRotate]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-5xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
              <Box className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2 font-mono">
                AQUA-T 3D MARS HABITAT SIMULATOR
              </h3>
              <p className="text-xs text-slate-400">
                선택된 기지 형태: <strong className="text-sky-300">{shapeInfo.name}</strong> | 착륙 지형: <strong className="text-sky-300">{terrainInfo.name.split(' ')[0]}</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-0 overflow-hidden">
          {/* 3D Canvas Projection viewport */}
          <div className="lg:col-span-2 bg-[#040711] relative p-6 flex flex-col items-center justify-center min-h-[380px] lg:min-h-[480px]">
            {/* Control bar overlay */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 text-xs">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 font-mono text-slate-300">
                <Compass className="w-4 h-4 text-sky-400" />
                <span>회전 각도: {rotation}°</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoRotate(!autoRotate)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border cursor-pointer ${
                    autoRotate
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {autoRotate ? '⏸️ 회전 정지' : '▶️ 회전 가동'}
                </button>
              </div>
            </div>

            {/* Simulated 3D Vector Base Viewport */}
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              {/* Mars Surface Planet Grid */}
              <div
                className="absolute inset-x-0 bottom-6 h-36 rounded-[100%] bg-gradient-to-t from-orange-950/80 via-amber-950/30 to-transparent border-t border-orange-500/30 transition-transform duration-300"
                style={{ transform: `rotate(${rotation * 0.2}deg)` }}
              />

              {/* Dynamic 3D Structural Vector render depending on shape */}
              <svg
                viewBox="-150 -150 300 300"
                className="w-full h-full max-w-[320px] max-h-[320px] drop-shadow-[0_0_25px_rgba(56,189,248,0.3)] transition-transform duration-100"
                style={{ transform: `rotateY(${rotation}deg) rotateX(15deg)` }}
              >
                {/* Base Shadow */}
                <ellipse cx="0" cy="80" rx="110" ry="35" fill="#000000" opacity="0.6" />

                {/* Base Shape Renderings */}
                {baseShape === 'dome' && (
                  <g>
                    {/* Geodesic Dome Structure */}
                    <path
                      d="M -90,70 A 90,90 0 0,1 90,70 Z"
                      fill="url(#domeGradient)"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                    />
                    {/* Geodesic Mesh Lines */}
                    <path d="M -90,70 L 0,-20 L 90,70" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 3" />
                    <path d="M -60,70 L 0,10 L 60,70" stroke="#0284c7" strokeWidth="1" />
                    <circle cx="0" cy="-20" r="10" fill="#38bdf8" fillOpacity="0.8" />
                    {/* Solar Panel Wings */}
                    <rect x="-130" y="50" width="35" height="15" fill="#1e293b" stroke="#38bdf8" strokeWidth="1" rx="2" />
                    <rect x="95" y="50" width="35" height="15" fill="#1e293b" stroke="#38bdf8" strokeWidth="1" rx="2" />
                  </g>
                )}

                {baseShape === 'hexagonal' && (
                  <g>
                    {/* Honeycomb Central Hexagon */}
                    <polygon
                      points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30"
                      fill="#0f172a"
                      stroke="#38bdf8"
                      strokeWidth="3"
                    />
                    {/* Sub-hexagons */}
                    <polygon points="65,-25 105,-5 105,35 65,55 25,35 25,-5" fill="#090d16" stroke="#0284c7" strokeWidth="1.5" />
                    <polygon points="-65,-25 -25,-5 -25,35 -65,55 -105,35 -105,-5" fill="#090d16" stroke="#0284c7" strokeWidth="1.5" />
                    <circle cx="0" cy="0" r="15" fill="#38bdf8" fillOpacity="0.6" />
                  </g>
                )}

                {baseShape === 'vault' && (
                  <g>
                    {/* Semi-cylindrical Arch Vault */}
                    <path
                      d="M -100,50 L -100,-10 A 50,50 0 0,1 100,-10 L 100,50 Z"
                      fill="#0f172a"
                      stroke="#38bdf8"
                      strokeWidth="3"
                    />
                    {/* Structural Arches */}
                    <line x1="-60" y1="-10" x2="-60" y2="50" stroke="#0284c7" strokeWidth="2" />
                    <line x1="0" y1="-60" x2="0" y2="50" stroke="#0284c7" strokeWidth="2" />
                    <line x1="60" y1="-10" x2="60" y2="50" stroke="#0284c7" strokeWidth="2" />
                    {/* Regolith top shield */}
                    <path d="M -110,-10 Q 0,-75 110,-10" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="4 4" />
                  </g>
                )}

                <defs>
                  <linearGradient id="domeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#0f172a" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Layer Selection Buttons */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setActiveLayer('exterior')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                  activeLayer === 'exterior'
                    ? 'bg-sky-500 text-slate-950 border-sky-400'
                    : 'bg-slate-900 text-slate-400 border-slate-800'
                }`}
              >
                외관 모듈 (Exterior)
              </button>
              <button
                type="button"
                onClick={() => setActiveLayer('interior')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                  activeLayer === 'interior'
                    ? 'bg-sky-500 text-slate-950 border-sky-400'
                    : 'bg-slate-900 text-slate-400 border-slate-800'
                }`}
              >
                내부 거주 구역 (Interior)
              </button>
              <button
                type="button"
                onClick={() => setActiveLayer('lifesupport')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                  activeLayer === 'lifesupport'
                    ? 'bg-sky-500 text-slate-950 border-sky-400'
                    : 'bg-slate-900 text-slate-400 border-slate-800'
                }`}
              >
                생명유지 시스템 (ECLSS)
              </button>
            </div>
          </div>

          {/* Right Spec Sidebar */}
          <div className="p-5 bg-slate-950 border-l border-slate-800 space-y-4 overflow-y-auto">
            <h4 className="text-sm font-bold text-white font-mono flex items-center gap-2 border-b border-slate-800 pb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              3D 기지 사양 및 시뮬레이션 정보
            </h4>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-[10px]">구조 내구성 지수</span>
                <div className="text-base font-bold text-sky-400 font-mono mt-0.5">{shapeInfo.durability}% (최상급)</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-[10px]">차폐 시스템</span>
                <p className="text-slate-200 mt-1 leading-relaxed">{shapeInfo.shelterSpecs.shielding}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px]">주요 설계 강점</span>
                <ul className="list-disc list-inside text-slate-300 space-y-1 text-[11px] pt-1">
                  {shapeInfo.shelterSpecs.keyFeatures.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all cursor-pointer"
              >
                3D 시뮬레이터 닫기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
