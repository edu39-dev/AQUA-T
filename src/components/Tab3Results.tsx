import React from 'react';
import { SimulatorState } from '../types';
import { TERRAINS, BASE_SHAPES, INITIAL_RESOURCES } from '../data/marsData';
import {
  Save,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ShieldAlert,
  Users,
  Calendar,
  Mountain,
  Box,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  Bot,
  Share2,
} from 'lucide-react';

interface Tab3ResultsProps {
  state: SimulatorState;
  updateState: (updates: Partial<SimulatorState>) => void;
  onPrev: () => void;
  onOpen3dModal: () => void;
  onOpenShelterModal: () => void;
  onOpenGeminiModal: () => void;
}

export const Tab3Results: React.FC<Tab3ResultsProps> = ({
  state,
  updateState,
  onPrev,
  onOpen3dModal,
  onOpenShelterModal,
  onOpenGeminiModal,
}) => {
  const handleSaveConditions = () => {
    updateState({ isSaved: true });
  };

  // Calculate survival duration algorithm
  const calculateSurvivalDays = () => {
    const terrainInfo = TERRAINS[state.terrain];
    const shapeInfo = BASE_SHAPES[state.baseShape];

    let baseCapacity = 110;
    const crewFactor = Math.max(0.45, 1.0 - (state.crewCount - 1) * 0.05);

    let terrainBonus = 0;
    if (state.terrain === 'medusae') terrainBonus = 18;
    else if (state.terrain === 'crater') terrainBonus = 12;
    else if (state.terrain === 'canyon') terrainBonus = 8;

    const shapeBonus = (shapeInfo.durability - 80) * 0.8;

    let priorityBonus = 0;
    if (state.resourcePriorities[0] === 'water') priorityBonus = 15;
    else if (state.resourcePriorities[0] === 'oxygen') priorityBonus = 12;
    else priorityBonus = 5;

    const climatePenalty = 5;

    const calculated = Math.round(
      (baseCapacity + terrainBonus + shapeBonus + priorityBonus - climatePenalty) * crewFactor
    );

    return Math.max(20, calculated);
  };

  const calculatedDays = calculateSurvivalDays();
  const isTargetMet = calculatedDays >= state.duration;

  const terrainInfo = TERRAINS[state.terrain];
  const shapeInfo = BASE_SHAPES[state.baseShape];

  const getImprovementSuggestions = () => {
    const suggestions: string[] = [];

    if (state.crewCount > 4 && calculatedDays < state.duration) {
      suggestions.push(`대원 수(${state.crewCount}명) 대비 생명유지장치 소비율이 높습니다. 대원 수를 4~6명 선으로 조정하거나 수경재배 기지를 확장하세요.`);
    }

    if (state.resourcePriorities[0] !== 'water') {
      suggestions.push('자원 1순위를 [물 (Water)]로 지정하면 수경재배 및 음용 자원 생성 효율이 증가하여 버틸 수 있는 기간이 +15일 늘어납니다.');
    }

    if (state.terrain !== 'medusae' && calculatedDays < state.duration) {
      suggestions.push('지형을 지하 수빙 매장량이 풍부한 [메두사 포새 형성층]으로 변경하면 수자원 자급률이 극대화됩니다.');
    }

    if (state.baseShape !== 'vault' && calculatedDays < state.duration) {
      suggestions.push('기지 구조를 [반원통형 아치]로 전환하면 상부 토양 차폐층 덕분에 야간 극저온 한파 및 방사선에 의한 전력 손실을 줄일 수 있습니다.');
    }

    if (suggestions.length === 0) {
      suggestions.push('현재 기지 설정이 매우 안정적입니다. 여비 수용 전력을 위한 백업 배터리를 추가 배치하는 것을 추천합니다.');
    }

    return suggestions;
  };

  return (
    <div className="space-y-6 bg-navy-900/50 border border-navy-700 p-6 md:p-7 rounded-xl shadow-xl">
      <div className="flex items-center justify-between pb-4 border-b border-navy-700">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2 border-l-4 border-aqua pl-3">
            03. 조건 저장 및 결과 확인
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            입력된 생존 조건들을 시스템에 전송하고 체류 가능 기간을 연산합니다.
          </p>
        </div>
        <span className="px-3 py-1 text-xs font-mono bg-aqua/10 text-aqua border border-aqua/30 rounded-full font-bold">
          03 / 03
        </span>
      </div>

      {/* Save Button Requirement: High contrast white button matching mockup */}
      <div className="p-5 rounded-xl bg-slate-950/90 border border-navy-700 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <Sparkles className="w-4 h-4 text-aqua" />
            <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono">시뮬레이션 데이터 전송</h3>
          </div>
          <p className="text-xs text-slate-400">
            조건 저장 및 시뮬레이션 데이터 전송 버튼을 누르면 설정이 고정 반영됩니다.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveConditions}
          className={`px-8 py-4 rounded font-bold text-xs tracking-widest transition-all flex items-center gap-2.5 shadow-lg uppercase cursor-pointer ${
            state.isSaved
              ? 'bg-slate-200 text-slate-950 border border-aqua shadow-[0_0_15px_rgba(125,211,252,0.4)]'
              : 'bg-white text-black hover:bg-slate-200'
          }`}
        >
          {state.isSaved ? (
            <>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>조건 저장 완료 (재전송 가능)</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5 text-slate-900" />
              <span>조건 저장 및 시뮬레이션 데이터 전송</span>
            </>
          )}
        </button>
      </div>

      {/* Gemini AI Share Feature Banner */}
      <div className="p-5 rounded-xl bg-gradient-to-r from-navy-900 via-slate-950 to-navy-900 border border-aqua/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1.5 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <Bot className="w-5 h-5 text-aqua animate-pulse" />
            <h3 className="text-base font-bold text-white font-michroma">
              Gemini AI 다른 사용자 공유 리포트
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            Gemini 3.6 Flash가 설계 조건을 분석하여 다른 대원들과 공유할 수 있는 종합 생존 브리핑 및 공유 URL을 생성합니다.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenGeminiModal}
          className="px-6 py-3.5 rounded-xl bg-aqua text-slate-950 font-extrabold text-xs tracking-wider hover:bg-sky-300 transition-all shadow-[0_0_20px_rgba(125,211,252,0.3)] uppercase flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Bot className="w-4 h-4" />
          <span>Gemini 공유 리포트 생성</span>
          <Share2 className="w-4 h-4 ml-1" />
        </button>
      </div>

      {/* Condition Summary Card */}
      <div className="p-5 rounded-xl bg-slate-950/90 border border-navy-700 space-y-4">
        <h4 className="text-xs font-bold text-slate-200 font-mono tracking-widest uppercase flex items-center gap-2">
          📋 저장된 최종 조건 요약
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-navy-800 border border-navy-700">
            <div className="text-slate-400 text-[11px] flex items-center gap-1 font-mono">
              <Calendar className="w-3.5 h-3.5 text-aqua" /> 목표 체류 기간
            </div>
            <div className="text-base font-mono font-bold text-white mt-1">{state.duration}D</div>
          </div>

          <div className="p-3 rounded-xl bg-navy-800 border border-navy-700">
            <div className="text-slate-400 text-[11px] flex items-center gap-1 font-mono">
              <Users className="w-3.5 h-3.5 text-aqua" /> 대원 수
            </div>
            <div className="text-base font-mono font-bold text-white mt-1">{state.crewCount}명</div>
          </div>

          <div className="p-3 rounded-xl bg-navy-800 border border-navy-700">
            <div className="text-slate-400 text-[11px] flex items-center gap-1 font-mono">
              <Mountain className="w-3.5 h-3.5 text-aqua" /> 선택 지형
            </div>
            <div className="text-xs font-bold text-white mt-1 truncate">{terrainInfo.name.split(' ')[0]}</div>
          </div>

          <div className="p-3 rounded-xl bg-navy-800 border border-navy-700">
            <div className="text-slate-400 text-[11px] flex items-center gap-1 font-mono">
              <Box className="w-3.5 h-3.5 text-aqua" /> 기지 구조
            </div>
            <div className="text-xs font-bold text-white mt-1">{shapeInfo.name}</div>
          </div>
        </div>

        {/* Priority display */}
        <div className="pt-2 flex items-center gap-2 text-xs">
          <span className="text-slate-400 font-bold font-mono">자원 우선순위:</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {state.resourcePriorities.map((id, idx) => {
              const res = INITIAL_RESOURCES.find((r) => r.id === id);
              return (
                <span
                  key={id}
                  className="px-3 py-1 rounded bg-navy-800 border border-navy-700 text-slate-200 font-mono text-[11px] flex items-center gap-1.5"
                >
                  <strong className="text-aqua">#{idx + 1}</strong> {res?.name.split(' ')[0]}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Calculated Survival Days Output */}
      <div className={`p-6 rounded-xl border transition-all ${
        isTargetMet
          ? 'bg-slate-950 border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.15)]'
          : 'bg-slate-950 border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
      }`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-slate-400 uppercase font-bold">
              시뮬레이션 연산 결과 (SIMULATION OUTPUT)
            </span>
            <h3 className="text-xl md:text-2xl font-extrabold text-white mt-1">
              예상 생존 가능 기간:{' '}
              <span className={isTargetMet ? 'text-emerald-400 font-mono font-black' : 'text-amber-400 font-mono font-black'}>
                {calculatedDays}D (Sol)
              </span>
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              목표 체류 기간({state.duration}D) 대비{' '}
              {isTargetMet ? (
                <strong className="text-emerald-400">+{calculatedDays - state.duration}D 초과 달성 (생존 성공)</strong>
              ) : (
                <strong className="text-amber-400">-{state.duration - calculatedDays}D 부족 (조건 보완 필요)</strong>
              )}
            </p>
          </div>

          <div className={`px-4 py-2 rounded-lg text-xs font-bold font-mono border ${
            isTargetMet
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
          }`}>
            {isTargetMet ? '✅ MISSION SURVIVABLE' : '⚠️ RESOURCE DEFICIT'}
          </div>
        </div>

        {/* Progress gauge */}
        <div className="mt-4 space-y-1.5">
          <div className="flex justify-between text-[11px] font-mono text-slate-400">
            <span>달성율</span>
            <span>{Math.round((calculatedDays / state.duration) * 100)}%</span>
          </div>
          <div className="w-full h-3 bg-navy-800 rounded-full overflow-hidden p-0.5 border border-navy-700">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                isTargetMet ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
              style={{ width: `${Math.min(100, Math.round((calculatedDays / state.duration) * 100))}%` }}
            />
          </div>
        </div>

        {/* Improvement Suggestions if deficit */}
        {!isTargetMet && (
          <div className="mt-5 p-4 rounded-xl bg-navy-800/90 border border-amber-500/30 space-y-2 text-xs">
            <h5 className="font-bold text-amber-300 flex items-center gap-1.5 font-mono">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
              체류 기간 연장을 위한 개선 방안 제시
            </h5>
            <ul className="space-y-1.5 text-slate-300 list-disc list-inside text-[11px]">
              {getImprovementSuggestions().map((sug, i) => (
                <li key={i} className="leading-relaxed">{sug}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Terrain threat hazard alert guide */}
      <div className="p-4 rounded-xl bg-slate-950/90 border border-navy-700 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-200 font-mono uppercase">
          <ShieldAlert className="w-4 h-4 text-orange-400" />
          지형별 실시간 기후 및 위협 시뮬레이션 감지
        </div>
        <div className="p-3.5 rounded-lg bg-navy-800 border border-navy-700 text-xs text-slate-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            <p className="font-bold text-white">
              감지된 대표 위협: [{terrainInfo.name.split(' ')[0]}] - 모래폭풍 및 영하 125°C 한파 감지
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              비상 상황 발생 시 기지 내부의 '비상 대피소'로 즉각 대피 연결 모드가 작동됩니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenShelterModal}
            className="px-4 py-2 rounded-lg bg-navy-900 border border-navy-700 text-aqua hover:bg-slate-800 text-xs font-bold transition-all shrink-0 cursor-pointer"
          >
            비상 대피소 둘러보기
          </button>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-4 border-t border-navy-700 flex items-center justify-between">
        <button
          type="button"
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl bg-navy-800 hover:bg-slate-800 text-slate-200 font-bold text-xs md:text-sm border border-navy-700 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>우선순위 변경 (이전)</span>
        </button>

        <div className="flex items-center gap-2 flex-wrap justify-end">
          <button
            type="button"
            onClick={onOpenGeminiModal}
            className="px-4 py-2.5 rounded-xl bg-navy-800 border border-aqua/50 text-aqua font-bold text-xs hover:bg-navy-700 transition-all cursor-pointer uppercase font-mono flex items-center gap-1.5"
          >
            <Bot className="w-4 h-4 text-aqua" />
            <span>Gemini 공유 리포트</span>
          </button>
          <button
            type="button"
            onClick={onOpenShelterModal}
            className="px-4 py-2.5 rounded-xl bg-navy-800 border border-navy-700 text-slate-200 font-bold text-xs hover:bg-slate-800 transition-all cursor-pointer uppercase font-mono"
          >
            비상 대피소 둘러보기
          </button>
          <button
            type="button"
            onClick={onOpen3dModal}
            className="px-5 py-2.5 rounded-xl bg-aqua text-slate-950 font-extrabold text-xs hover:bg-sky-300 transition-all shadow-[0_0_15px_rgba(125,211,252,0.3)] cursor-pointer uppercase font-mono"
          >
            3D 시뮬레이터 바로가기
          </button>
        </div>
      </div>
    </div>
  );
};
