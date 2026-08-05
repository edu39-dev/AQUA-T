import React from 'react';
import { SimulatorState, TerrainType, BaseShape } from '../types';
import { TERRAINS, BASE_SHAPES } from '../data/marsData';
import { Users, Calendar, Mountain, Box, ArrowRight, Check } from 'lucide-react';

interface Tab1SettingsProps {
  state: SimulatorState;
  updateState: (updates: Partial<SimulatorState>) => void;
  onNext: () => void;
}

export const Tab1Settings: React.FC<Tab1SettingsProps> = ({ state, updateState, onNext }) => {
  return (
    <div className="space-y-6 bg-navy-900/50 border border-navy-700 p-6 md:p-7 rounded-xl shadow-xl">
      <div className="flex items-center justify-between pb-4 border-b border-navy-700">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2 border-l-4 border-aqua pl-3">
            01. 환경 및 조건 설정
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            생존을 위한 체류 기간, 대원 수, 화성 지형 및 기지 구조 파라미터를 입력하십시오.
          </p>
        </div>
        <span className="px-3 py-1 text-xs font-mono bg-aqua/10 text-aqua border border-aqua/30 rounded-full font-bold">
          01 / 03
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Stay Duration */}
        <div className="p-4 rounded-xl bg-slate-950/90 border border-navy-700 space-y-3">
          <label className="flex items-center justify-between text-xs font-bold text-slate-200">
            <span className="flex items-center gap-2 uppercase tracking-wide text-slate-300">
              <Calendar className="w-4 h-4 text-aqua" /> 체류 기간 (30 - 365 Days)
            </span>
            <span className="text-sm font-mono font-extrabold text-aqua px-2.5 py-0.5 rounded bg-slate-900 border border-navy-700">
              {state.duration}D
            </span>
          </label>
          <input
            type="range"
            min={30}
            max={365}
            step={5}
            value={state.duration}
            onChange={(e) => updateState({ duration: Number(e.target.value) })}
            className="w-full h-2 bg-navy-800 rounded-lg appearance-none cursor-pointer accent-aqua"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400">
            <span>30D (단기 탐사)</span>
            <span className="text-aqua font-semibold">90D (권장 미션)</span>
            <span>365D (장기 정착)</span>
          </div>
        </div>

        {/* 2. Crew Size */}
        <div className="p-4 rounded-xl bg-slate-950/90 border border-navy-700 space-y-3">
          <label className="flex items-center justify-between text-xs font-bold text-slate-200">
            <span className="flex items-center gap-2 uppercase tracking-wide text-slate-300">
              <Users className="w-4 h-4 text-aqua" /> 대원 수 (1 - 10 Personnel)
            </span>
            <span className="text-sm font-mono font-extrabold text-aqua px-2.5 py-0.5 rounded bg-slate-900 border border-navy-700">
              {state.crewCount} 명
            </span>
          </label>
          <div className="flex items-center gap-1.5 flex-wrap">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => {
              const selected = state.crewCount === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => updateState({ crewCount: num })}
                  className={`flex-1 min-w-[36px] py-2 rounded-lg font-mono text-xs font-bold transition-all border cursor-pointer ${
                    selected
                      ? 'bg-aqua text-slate-950 border-aqua shadow-[0_0_10px_rgba(125,211,252,0.4)] scale-105'
                      : 'bg-navy-800 text-slate-400 border-navy-700 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-400">
            대원 1인당 일일 산소 0.84kg, 음용수 및 수경재배수 3.5L, 고열량 식량 2.2kg 필요.
          </p>
        </div>
      </div>

      {/* 3. Mars Terrain Selector */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">
          <Mountain className="w-4 h-4 text-aqua" /> 화성 지형 선택
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(Object.keys(TERRAINS) as TerrainType[]).map((key) => {
            const item = TERRAINS[key];
            const isSelected = state.terrain === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => updateState({ terrain: key })}
                className={`p-4 rounded-xl text-left transition-all border relative flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-aqua/10 border-aqua shadow-[0_0_15px_rgba(125,211,252,0.15)] ring-1 ring-aqua/50'
                    : 'bg-slate-950/80 border-navy-700 hover:bg-navy-800/80 hover:border-slate-500'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-aqua text-slate-950 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}
                <div className="space-y-1 pr-6">
                  <h4 className="text-sm font-bold text-white">{item.name}</h4>
                  <p className="text-[11px] font-mono text-aqua">{item.tagline}</p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2">{item.description}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-navy-700 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>온도: {item.tempMin}°C ~ {item.tempMax}°C</span>
                  <span>모래폭풍: {item.dustStormRisk}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Base Shape Selector */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">
          <Box className="w-4 h-4 text-aqua" /> 기지 구조 형태 선택
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(Object.keys(BASE_SHAPES) as BaseShape[]).map((key) => {
            const item = BASE_SHAPES[key];
            const isSelected = state.baseShape === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => updateState({ baseShape: key })}
                className={`p-4 rounded-xl text-left transition-all border relative cursor-pointer ${
                  isSelected
                    ? 'bg-aqua/10 border-aqua shadow-[0_0_15px_rgba(125,211,252,0.15)] ring-1 ring-aqua/50'
                    : 'bg-slate-950/80 border-navy-700 hover:bg-navy-800/80 hover:border-slate-500'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-aqua text-slate-950 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">{item.englishName}</span>
                  <h4 className="text-base font-bold text-white">{item.name}</h4>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{item.description}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-navy-700 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400">내풍/내압 구조 내구성</span>
                  <span className="text-emerald-400 font-bold">{item.durability}%</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-4 border-t border-navy-700 flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="px-6 py-3.5 rounded-xl bg-white text-slate-950 font-bold text-xs tracking-widest hover:bg-slate-200 transition-colors uppercase flex items-center gap-2 cursor-pointer shadow-lg"
        >
          <span>생존 자원 우선순위 지정으로 이동</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
