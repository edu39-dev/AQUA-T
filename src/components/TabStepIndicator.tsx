import React from 'react';
import { Settings, BarChart2, CheckCircle2 } from 'lucide-react';

interface TabStepIndicatorProps {
  currentTab: number;
  onTabClick: (step: number) => void;
}

export const TabStepIndicator: React.FC<TabStepIndicatorProps> = ({ currentTab, onTabClick }) => {
  const steps = [
    { number: 1, title: '01. 환경 및 조건 설정', icon: <Settings className="w-4 h-4" /> },
    { number: 2, title: '02. 생존 자원 우선순위 지정', icon: <BarChart2 className="w-4 h-4" /> },
    { number: 3, title: '03. 조건 저장 및 결과 확인', icon: <CheckCircle2 className="w-4 h-4" /> },
  ];

  return (
    <div className="my-6 p-4 rounded-xl bg-navy-900/60 border border-navy-700 shadow-xl">
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-xs font-mono font-bold tracking-widest text-aqua uppercase">
          시뮬레이터 설정 단계 (SIMULATOR WIZARD)
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-aqua/10 text-aqua border border-aqua/30">
          STEP {currentTab} / 3
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {steps.map((step) => {
          const isActive = currentTab === step.number;
          const isCompleted = currentTab > step.number;

          return (
            <button
              key={step.number}
              type="button"
              onClick={() => onTabClick(step.number)}
              className={`flex items-center gap-3 p-3.5 rounded-xl transition-all border text-left cursor-pointer ${
                isActive
                  ? 'bg-aqua/10 border-aqua text-white shadow-[0_0_15px_rgba(125,211,252,0.2)]'
                  : isCompleted
                  ? 'bg-navy-800 border-navy-700 text-slate-200 hover:border-slate-500'
                  : 'bg-slate-950/70 border-navy-700 text-slate-400 hover:text-slate-300 hover:border-slate-600'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                  isActive
                    ? 'bg-aqua text-slate-950 shadow-md font-extrabold'
                    : isCompleted
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-navy-800 text-slate-400 border border-navy-700'
                }`}
              >
                {step.number}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  PHASE {step.number}
                </div>
                <div className="text-xs font-bold truncate">{step.title}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
