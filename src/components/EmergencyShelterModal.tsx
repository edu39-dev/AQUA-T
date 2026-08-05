import React, { useState } from 'react';
import { BaseShape } from '../types';
import { BASE_SHAPES } from '../data/marsData';
import { X, ShieldAlert, Layers, Box, Cpu, Zap, HeartPulse, Droplet, PackageCheck, Crosshair } from 'lucide-react';

interface EmergencyShelterModalProps {
  currentBaseShape: BaseShape;
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyShelterModal: React.FC<EmergencyShelterModalProps> = ({
  currentBaseShape,
  isOpen,
  onClose
}) => {
  const [selectedShape, setSelectedShape] = useState<BaseShape>(currentBaseShape);
  const [activeTabLayer, setActiveTabLayer] = useState<'all' | 'supplies' | 'lifesupport' | 'interior'>('all');

  if (!isOpen) return null;

  const shapeInfo = BASE_SHAPES[selectedShape];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-5xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-orange-500/20 text-orange-400 border border-orange-500/30">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2 font-mono">
                화성 비상 대피소 도면 둘러보기 (EMERGENCY SHELTER CAD)
              </h3>
              <p className="text-xs text-slate-400">
                극한의 모래폭풍 및 방사선 피폭 시 즉각 대피 가능한 비상 대피소의 정밀 도면 및 내부 생존 물자 인테리어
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

        {/* Shape Switcher Tabs */}
        <div className="p-3 bg-slate-950/80 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-mono text-slate-400 shrink-0 px-2">기지 형태별 도면 선택:</span>
          {(Object.keys(BASE_SHAPES) as BaseShape[]).map((shapeKey) => {
            const isSelected = selectedShape === shapeKey;
            const item = BASE_SHAPES[shapeKey];
            return (
              <button
                key={shapeKey}
                type="button"
                onClick={() => setSelectedShape(shapeKey)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>{item.name} 도면</span>
              </button>
            );
          })}
        </div>

        {/* Modal Main Content */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-0 overflow-y-auto">
          {/* SVG Vector Blueprint Viewer */}
          <div className="lg:col-span-2 bg-[#030611] p-6 relative flex flex-col items-center justify-center min-h-[380px] lg:min-h-[460px] border-b lg:border-b-0 lg:border-r border-slate-800">
            {/* Grid overlay background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px]" />

            {/* Title / Watermark overlay */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 font-mono text-[11px] text-sky-400 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
              <Crosshair className="w-3.5 h-3.5 text-sky-400 animate-spin" />
              <span>AQUA-T ARCHITECTURAL SCHEMATIC: {shapeInfo.englishName}</span>
            </div>

            {/* SVG Floorplan Blueprint Rendering */}
            <div className="relative w-full max-w-lg aspect-square flex items-center justify-center py-4">
              <svg viewBox="0 0 500 500" className="w-full h-full max-w-[420px] max-h-[420px]">
                {/* Blueprint Grid & Axis Lines */}
                <circle cx="250" cy="250" r="220" fill="none" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="250" y1="20" x2="250" y2="480" stroke="#1e293b" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="20" y1="250" x2="480" y2="250" stroke="#1e293b" strokeWidth="1" strokeDasharray="2 2" />

                {/* DOME BLUEPRINT */}
                {selectedShape === 'dome' && (
                  <g>
                    {/* Outer Radiation Shield Ring */}
                    <circle cx="250" cy="250" r="200" fill="#090e1a" stroke="#38bdf8" strokeWidth="4" />
                    <circle cx="250" cy="250" r="185" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="6 3" />

                    {/* Central Core Life-Support Chamber */}
                    <circle cx="250" cy="250" r="75" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
                    <text x="250" y="245" fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      중앙 생명유지 코어
                    </text>
                    <text x="250" y="260" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">
                      (ECLSS CENTRAL CORE)
                    </text>

                    {/* 4 Radial Compartments */}
                    {/* Top Sector: Medical & Bunks */}
                    <path d="M 250,50 A 200,200 0 0,1 425,150 L 305,200 A 75,75 0 0,0 250,175 Z" fill="#030712" stroke="#1e293b" strokeWidth="2" />
                    <text x="325" y="115" fill="#4ade80" fontSize="10" fontWeight="bold" textAnchor="middle">
                      🏥 비상 의료 & 수면 캡슐
                    </text>

                    {/* Right Sector: Emergency Rations */}
                    <path d="M 425,150 A 200,200 0 0,1 425,350 L 305,300 A 75,75 0 0,0 305,200 Z" fill="#030712" stroke="#1e293b" strokeWidth="2" />
                    <text x="370" y="255" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">
                      📦 식량 & 수경재배
                    </text>

                    {/* Bottom Sector: Oxygen & Water Filtration */}
                    <path d="M 425,350 A 200,200 0 0,1 250,450 L 250,325 A 75,75 0 0,0 305,300 Z" fill="#030712" stroke="#1e293b" strokeWidth="2" />
                    <text x="325" y="390" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">
                      💧 산소/재생수 탱크
                    </text>

                    {/* Left Sector: Emergency Airlock & Power */}
                    <path d="M 250,450 A 200,200 0 0,1 75,350 L 195,300 A 75,75 0 0,0 250,325 Z" fill="#030712" stroke="#1e293b" strokeWidth="2" />
                    <text x="175" y="390" fill="#a855f7" fontSize="10" fontWeight="bold" textAnchor="middle">
                      ⚡ 비상 배터리 & 에어락
                    </text>

                    {/* Interior Furnishings Details */}
                    <rect x="235" y="65" width="30" height="15" rx="3" fill="#38bdf8" fillOpacity="0.4" stroke="#38bdf8" />
                    <rect x="360" y="180" width="25" height="40" rx="3" fill="#f59e0b" fillOpacity="0.4" stroke="#f59e0b" />
                    <circle cx="320" cy="340" r="14" fill="#38bdf8" fillOpacity="0.5" stroke="#38bdf8" />
                  </g>
                )}

                {/* HEXAGONAL BLUEPRINT */}
                {selectedShape === 'hexagonal' && (
                  <g>
                    {/* Honeycomb Outer Matrix */}
                    <polygon points="250,30 420,130 420,330 250,430 80,330 80,130" fill="#090e1a" stroke="#38bdf8" strokeWidth="4" />

                    {/* Interlocking Hex Cells */}
                    {/* Center Hex */}
                    <polygon points="250,170 310,205 310,275 250,310 190,275 190,205" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
                    <text x="250" y="240" fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      중앙 관제 셀
                    </text>

                    {/* Top Hex: Medical & Life Support */}
                    <polygon points="250,50 310,85 310,155 250,190 190,155 190,85" fill="#030712" stroke="#4ade80" strokeWidth="2" />
                    <text x="250" y="125" fill="#4ade80" fontSize="10" fontWeight="bold" textAnchor="middle">
                      🏥 비상 의료격벽
                    </text>

                    {/* Bottom Hex: Water & Rations */}
                    <polygon points="250,290 310,325 310,395 250,430 190,395 190,325" fill="#030712" stroke="#38bdf8" strokeWidth="2" />
                    <text x="250" y="365" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">
                      💧 수자원 정화 셀
                    </text>

                    {/* Left Hex: Airlock */}
                    <polygon points="120,170 180,205 180,275 120,310 60,275 60,205" fill="#030712" stroke="#a855f7" strokeWidth="2" />
                    <text x="120" y="245" fill="#a855f7" fontSize="10" fontWeight="bold" textAnchor="middle">
                      🚪 비상 에어락
                    </text>

                    {/* Right Hex: Supply Racks */}
                    <polygon points="380,170 440,205 440,275 380,310 320,275 320,205" fill="#030712" stroke="#f59e0b" strokeWidth="2" />
                    <text x="380" y="245" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">
                      📦 물자 보관 셀
                    </text>
                  </g>
                )}

                {/* VAULT BLUEPRINT */}
                {selectedShape === 'vault' && (
                  <g>
                    {/* Tunnel Arch Outer Shell */}
                    <rect x="70" y="60" width="360" height="380" rx="40" fill="#090e1a" stroke="#38bdf8" strokeWidth="4" />

                    {/* Central Tunnel Corridor */}
                    <rect x="210" y="80" width="80" height="340" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                    <text x="250" y="250" fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace" transform="rotate(-90 250 250)">
                      메인 관통 비상 통로 (CORRIDOR)
                    </text>

                    {/* Left Bay 1: Bunks & Medical */}
                    <rect x="90" y="90" width="110" height="150" rx="8" fill="#030712" stroke="#4ade80" strokeWidth="2" />
                    <text x="145" y="165" fill="#4ade80" fontSize="10" fontWeight="bold" textAnchor="middle">
                      🏥 수면 & 바이탈
                    </text>

                    {/* Left Bay 2: Rations Storage */}
                    <rect x="90" y="260" width="110" height="160" rx="8" fill="#030712" stroke="#f59e0b" strokeWidth="2" />
                    <text x="145" y="340" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">
                      📦 식량 보관 랙
                    </text>

                    {/* Right Bay 1: Oxygen Scrubbers */}
                    <rect x="300" y="90" width="110" height="150" rx="8" fill="#030712" stroke="#38bdf8" strokeWidth="2" />
                    <text x="355" y="165" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">
                      💨 산소 리사이클러
                    </text>

                    {/* Right Bay 2: Power Generators */}
                    <rect x="300" y="260" width="110" height="160" rx="8" fill="#030712" stroke="#a855f7" strokeWidth="2" />
                    <text x="355" y="340" fill="#a855f7" fontSize="10" fontWeight="bold" textAnchor="middle">
                      ⚡ 비상 발전 장치
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Right Detailed Interior Furnishing Specs */}
          <div className="p-5 bg-slate-950 space-y-4 overflow-y-auto">
            <h4 className="text-sm font-bold text-white font-mono flex items-center gap-2 border-b border-slate-800 pb-2">
              <PackageCheck className="w-4 h-4 text-sky-400" />
              대피소 내부 인테리어 & 비상 물품 배치
            </h4>

            {/* Capacity & Shielding Info */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
              <div>
                <span className="text-slate-400 text-[10px]">수용 가능 인원</span>
                <p className="font-bold text-sky-300 text-sm mt-0.5">{shapeInfo.shelterSpecs.capacity}</p>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <span className="text-slate-400 text-[10px]">특수 방사선/한파 차폐 재질</span>
                <p className="font-semibold text-slate-200 mt-0.5">{shapeInfo.shelterSpecs.shielding}</p>
              </div>
            </div>

            {/* Interior Furnishings Details */}
            <div className="space-y-2 text-xs">
              <h5 className="font-bold text-slate-200 flex items-center gap-1.5">
                🛋️ 자연스러운 내부 인테리어 배치
              </h5>
              <div className="space-y-1.5">
                {shapeInfo.shelterSpecs.interiorFurnishings.map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 text-slate-300 text-[11px] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Supplies Details */}
            <div className="space-y-2 text-xs pt-2">
              <h5 className="font-bold text-slate-200 flex items-center gap-1.5">
                🎒 비상 생존 물품 및 구조 장비
              </h5>
              <div className="space-y-1.5">
                {shapeInfo.shelterSpecs.emergencySupplies.map((supply, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 text-slate-300 text-[11px] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                    <span>{supply}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all cursor-pointer"
              >
                도면 창 닫기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
