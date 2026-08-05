import React from 'react';
import { SimulatorState, ResourceType } from '../types';
import { INITIAL_RESOURCES } from '../data/marsData';
import { Droplet, Wind, Utensils, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

interface Tab2PrioritiesProps {
  state: SimulatorState;
  updateState: (updates: Partial<SimulatorState>) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Tab2Priorities: React.FC<Tab2PrioritiesProps> = ({
  state,
  updateState,
  onPrev,
  onNext
}) => {
  const currentPriorities = state.resourcePriorities;

  const moveResource = (index: number, direction: 'up' | 'down') => {
    const newPriorities = [...currentPriorities];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= newPriorities.length) return;

    const temp = newPriorities[index];
    newPriorities[index] = newPriorities[targetIndex];
    newPriorities[targetIndex] = temp;

    updateState({ resourcePriorities: newPriorities });
  };

  const getResourceIcon = (id: ResourceType) => {
    switch (id) {
      case 'water':
        return <Droplet className="w-5 h-5 text-aqua" />;
      case 'oxygen':
        return <Wind className="w-5 h-5 text-cyan-300" />;
      case 'food':
        return <Utensils className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="space-y-6 bg-navy-900/50 border border-navy-700 p-6 md:p-7 rounded-xl shadow-xl">
      <div className="flex items-center justify-between pb-4 border-b border-navy-700">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2 border-l-4 border-aqua pl-3">
            02. 생존 자원 우선순위 지정
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            물, 산소, 식량 중 화성 기지에서 최우선으로 확보 및 공급할 자원의 순위를 지정합니다.
          </p>
        </div>
        <span className="px-3 py-1 text-xs font-mono bg-aqua/10 text-aqua border border-aqua/30 rounded-full font-bold">
          02 / 03
        </span>
      </div>

      <div className="space-y-3">
        <div className="p-3.5 rounded-xl bg-slate-950/90 border border-navy-700 text-xs text-slate-300 flex items-center justify-between">
          <span>위/아래 화살표 버튼을 클릭하여 <strong>1순위 ~ 3순위</strong>를 변경하세요.</span>
          <span className="font-mono text-aqua text-[11px] font-bold">우선순위 자동 저장 중</span>
        </div>

        <div className="space-y-3">
          {currentPriorities.map((resourceId, index) => {
            const item = INITIAL_RESOURCES.find((r) => r.id === resourceId);
            if (!item) return null;

            const rank = index + 1;

            return (
              <div
                key={resourceId}
                className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                  rank === 1
                    ? 'bg-aqua/10 border-aqua shadow-[0_0_15px_rgba(125,211,252,0.15)]'
                    : rank === 2
                    ? 'bg-slate-950/90 border-navy-700'
                    : 'bg-slate-950/60 border-navy-700/80'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex flex-col items-center justify-center w-10 h-10 rounded-xl bg-navy-800 border border-navy-700 font-mono font-black text-lg">
                    <span className={rank === 1 ? 'text-aqua' : rank === 2 ? 'text-slate-300' : 'text-slate-500'}>
                      #{rank}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-navy-700">
                    {getResourceIcon(resourceId)}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-white">{item.name}</h4>
                      {rank === 1 && (
                        <span className="px-2.5 py-0.5 text-[10px] font-bold bg-aqua/20 text-aqua border border-aqua/40 rounded-full flex items-center gap-1 font-mono">
                          <ShieldCheck className="w-3 h-3" /> 최우선 자원
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{item.description}</p>
                  </div>
                </div>

                {/* Priority Controls */}
                <div className="flex items-center gap-1.5 self-end sm:self-center">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveResource(index, 'up')}
                    className="p-2 rounded-lg bg-navy-800 border border-navy-700 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-200 transition-all cursor-pointer"
                    title="순위 올리기"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={index === currentPriorities.length - 1}
                    onClick={() => moveResource(index, 'down')}
                    className="p-2 rounded-lg bg-navy-800 border border-navy-700 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-200 transition-all cursor-pointer"
                    title="순위 내리기"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Resource Impact Analysis Box */}
      <div className="p-4 rounded-xl bg-slate-950/90 border border-navy-700 text-xs space-y-2">
        <h5 className="font-bold text-slate-200 flex items-center gap-1.5 font-mono">
          💡 자원 우선순위 시뮬레이션 영향 분석
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] text-slate-400 pt-1">
          <div className="p-2.5 rounded bg-navy-800 border border-navy-700">
            <span className="font-bold text-aqua">1순위 영향:</span> 대원의 핵심 생체유지 장치 전력 및 자원이 우선 할당되어 탈수/치명 손상 예방.
          </div>
          <div className="p-2.5 rounded bg-navy-800 border border-navy-700">
            <span className="font-bold text-aqua">2순위 영향:</span> 상시 일정 보급을 유지하며 예비 저장탱크 자동 충전.
          </div>
          <div className="p-2.5 rounded bg-navy-800 border border-navy-700">
            <span className="font-bold text-aqua">3순위 영향:</span> 비상 모래폭풍 발생 시 일시 제한 유통 모드로 자동 세이프가드 전환.
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-4 border-t border-navy-700 flex items-center justify-between">
        <button
          type="button"
          onClick={onPrev}
          className="px-5 py-3 rounded-xl bg-navy-800 hover:bg-slate-800 text-slate-200 font-bold text-xs border border-navy-700 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>이전 단계</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="px-6 py-3.5 rounded-xl bg-white text-slate-950 font-bold text-xs tracking-widest hover:bg-slate-200 transition-colors uppercase flex items-center gap-2 cursor-pointer shadow-lg"
        >
          <span>조건 저장 및 결과 확인</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
