import React from 'react';
import { Droplet, Radio, ShieldCheck, Sparkles, Bot, Share2 } from 'lucide-react';

interface HeaderProps {
  currentStep: number;
  onOpenGeminiModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentStep, onOpenGeminiModal }) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-navy-700 px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Logo and Water drop icon */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-navy-900 border border-navy-700 shadow-[0_0_15px_rgba(125,211,252,0.15)]">
            <Droplet className="w-6 h-6 text-aqua fill-aqua/20 animate-pulse" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-aqua rounded-full animate-ping" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-michroma font-bold text-2xl tracking-wider text-white">
                AQUA-T
              </span>
              <span className="px-2.5 py-0.5 text-[10px] font-mono tracking-widest text-aqua bg-aqua/10 border border-aqua/30 rounded-full">
                MARS BASE v3.0
              </span>
            </div>
          </div>

          <div className="hidden lg:block h-6 w-[1px] bg-navy-700 mx-2" />
          
          <p className="hidden lg:block text-xs tracking-wide text-slate-400 max-w-[340px] leading-tight italic">
            AQUA-T — 화성에서 살아남을 나만의 기지를 미리 설계해보는 시뮬레이터
          </p>
        </div>

        {/* System Status Section and Gemini Share button */}
        <div className="flex items-center gap-4 sm:gap-5 justify-between md:justify-end">
          {onOpenGeminiModal && (
            <button
              type="button"
              onClick={onOpenGeminiModal}
              className="px-3 py-1.5 rounded-lg bg-navy-800 border border-aqua/40 hover:bg-navy-700 text-aqua font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Gemini 공유 리포트 열기"
            >
              <Bot className="w-4 h-4 text-aqua animate-pulse" />
              <span className="hidden sm:inline font-mono">Gemini 공유</span>
              <Share2 className="w-3.5 h-3.5 opacity-80" />
            </button>
          )}

          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold font-mono">System Status</span>
              <span className="text-xs sm:text-sm text-emerald-400 font-mono font-bold">PROCEEDING ({currentStep}/3)</span>
            </div>
            <div className="w-24 sm:w-32 h-2 bg-navy-800 rounded-full overflow-hidden border border-navy-700">
              <div
                className="h-full bg-aqua shadow-[0_0_10px_#7dd3fc] transition-all duration-300"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Subtitle Display */}
      <div className="mt-2 pt-2 border-t border-navy-700/60 lg:hidden text-center text-xs font-medium text-aqua flex items-center justify-between">
        <span>AQUA-T — 화성 생존 시뮬레이터</span>
        {onOpenGeminiModal && (
          <button
            type="button"
            onClick={onOpenGeminiModal}
            className="text-[11px] font-mono text-aqua underline flex items-center gap-1 cursor-pointer"
          >
            <Bot className="w-3 h-3" />
            Gemini 공유
          </button>
        )}
      </div>
    </header>
  );
};
