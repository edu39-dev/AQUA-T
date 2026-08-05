import React, { useState, useEffect } from 'react';
import { SimulatorState } from '../types';
import { TERRAINS, BASE_SHAPES, INITIAL_RESOURCES } from '../data/marsData';
import {
  Sparkles,
  Share2,
  Copy,
  Check,
  X,
  Bot,
  ShieldCheck,
  Radio,
  FileText,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';

interface GeminiShareReportData {
  title: string;
  commanderEval: string;
  resourceAnalysis: string;
  tacticalAdvice: string[];
  motto: string;
  shareSummarySnippet: string;
}

interface GeminiShareModalProps {
  state: SimulatorState;
  isOpen: boolean;
  onClose: () => void;
  isSharedFromUrl?: boolean;
}

export const GeminiShareModal: React.FC<GeminiShareModalProps> = ({
  state,
  isOpen,
  onClose,
  isSharedFromUrl = false,
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<GeminiShareReportData | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);

  // Generate shareable URL
  const getShareableUrl = () => {
    const params = new URLSearchParams({
      duration: state.duration.toString(),
      crew: state.crewCount.toString(),
      terrain: state.terrain,
      shape: state.baseShape,
      prio: state.resourcePriorities.join(','),
      shared: 'true',
    });
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
  };

  const fetchGeminiReport = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/gemini/share-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          duration: state.duration,
          crewCount: state.crewCount,
          terrain: state.terrain,
          baseShape: state.baseShape,
          resourcePriorities: state.resourcePriorities,
          calculatedDays: calculateSurvivalDays(state),
        }),
      });

      const data = await response.json();
      if (data.success && data.report) {
        setReport(data.report);
      } else {
        throw new Error(data.error || 'Gemini 리포트를 생성하지 못했습니다.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Gemini API 연산 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  // Helper survival calculation for prompt accuracy
  function calculateSurvivalDays(s: SimulatorState): number {
    let baseCapacity = 110;
    const crewFactor = Math.max(0.45, 1.0 - (s.crewCount - 1) * 0.05);
    let terrainBonus = 0;
    if (s.terrain === 'medusae') terrainBonus = 18;
    else if (s.terrain === 'crater') terrainBonus = 12;
    else if (s.terrain === 'canyon') terrainBonus = 8;
    const shapeBonus = (BASE_SHAPES[s.baseShape].durability - 80) * 0.8;
    let priorityBonus = 0;
    if (s.resourcePriorities[0] === 'water') priorityBonus = 15;
    else if (s.resourcePriorities[0] === 'oxygen') priorityBonus = 12;
    return Math.round((baseCapacity + terrainBonus + shapeBonus + priorityBonus) * crewFactor) - 5;
  }

  useEffect(() => {
    if (isOpen && !report && !loading) {
      fetchGeminiReport();
    }
  }, [isOpen]);

  const handleCopyLink = () => {
    const url = getShareableUrl();
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyFullReport = () => {
    if (!report) return;
    const terrainName = TERRAINS[state.terrain].name;
    const shapeName = BASE_SHAPES[state.baseShape].name;
    const fullText = `🚀 [AQUA-T 화성 기지 Gemini 공유 리포트]
📌 미션 슬로건: "${report.motto}"
- 목표 체류 기간: ${state.duration}일 | 대원 수: ${state.crewCount}명
- 착륙 지형: ${terrainName} | 기지 구조: ${shapeName}
- 자원 우선순위: ${state.resourcePriorities.map(p => INITIAL_RESOURCES.find(r => r.id === p)?.name).join(' > ')}

🤖 사령관 총평:
${report.commanderEval}

💡 생존 전략 분석:
${report.resourceAnalysis}

⚡ 대원 핵심 지침:
${report.tacticalAdvice.map((adv, i) => `${i + 1}. ${adv}`).join('\n')}

🔗 나만의 화성 기지 확인하기: ${getShareableUrl()}`;

    navigator.clipboard.writeText(fullText);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-[#020617] border border-aqua/40 rounded-2xl shadow-[0_0_30px_rgba(125,211,252,0.15)] overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-navy-700 bg-slate-900/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-aqua/10 border border-aqua/30 text-aqua">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white font-michroma">
                  Gemini AI 공유 리포트
                </h3>
                {isSharedFromUrl && (
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full">
                    공유받은 설계
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">
                AQUA-T AI 사령관이 연산한 다른 대원 전송용 화성 생존 전략 리포트
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-navy-800 border border-navy-700 hover:bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 border-4 border-aqua/20 border-t-aqua rounded-full animate-spin" />
                <Bot className="w-8 h-8 text-aqua animate-pulse" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold font-mono text-aqua tracking-wider">
                  Gemini 3.6 Flash AI 사령관 분석 중...
                </p>
                <p className="text-xs text-slate-400">
                  기지 파라미터, 대원 수, 기후 위험 요소를 종합 연산하고 있습니다.
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="p-5 rounded-xl bg-red-950/40 border border-red-500/40 space-y-3 text-center">
              <AlertTriangle className="w-8 h-8 text-red-400 mx-auto" />
              <p className="text-sm font-bold text-red-200">{error}</p>
              <button
                type="button"
                onClick={fetchGeminiReport}
                className="px-4 py-2 rounded-lg bg-navy-800 border border-navy-700 text-xs font-bold text-white hover:bg-slate-800 flex items-center gap-1.5 mx-auto cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>다시 시도</span>
              </button>
            </div>
          ) : report ? (
            <>
              {/* Mission Motto Banner */}
              <div className="p-4 rounded-xl bg-aqua/5 border border-aqua/30 text-center space-y-1">
                <span className="text-[10px] font-mono tracking-widest text-aqua uppercase font-bold">
                  MISSION MOTTO
                </span>
                <p className="text-base font-bold text-white italic">"{report.motto}"</p>
              </div>

              {/* Commander Evaluation */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-navy-700 space-y-2">
                <h4 className="text-xs font-bold font-mono text-aqua uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-aqua" />
                  사령관 종합 생존 평가
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {report.commanderEval}
                </p>
              </div>

              {/* Resource Strategy Analysis */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-navy-700 space-y-2">
                <h4 className="text-xs font-bold font-mono text-aqua uppercase tracking-wider flex items-center gap-2">
                  <Radio className="w-4 h-4 text-aqua" />
                  자원 공급 및 우선순위 분석
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {report.resourceAnalysis}
                </p>
              </div>

              {/* Tactical Directives */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-navy-700 space-y-3">
                <h4 className="text-xs font-bold font-mono text-aqua uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-4 h-4 text-aqua" />
                  대원 전파용 핵심 지침 (Tactical Directives)
                </h4>
                <div className="space-y-2">
                  {report.tacticalAdvice.map((advice, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-lg bg-navy-800 border border-navy-700 text-xs text-slate-200 flex items-start gap-2.5"
                    >
                      <span className="w-5 h-5 rounded bg-aqua text-slate-950 font-mono font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                        0{i + 1}
                      </span>
                      <span>{advice}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* One line summary snippet */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-navy-700 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">
                  공유용 요약 문구
                </span>
                <p className="text-xs text-slate-300 font-mono italic">
                  "{report.shareSummarySnippet}"
                </p>
              </div>
            </>
          ) : null}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-navy-700 bg-slate-900/90 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-navy-800 border border-navy-700 hover:bg-slate-800 text-xs font-bold text-slate-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">공유 URL 복사됨!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-aqua" />
                  <span>공유 URL 복사</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyFullReport}
              disabled={!report || loading}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-navy-800 border border-navy-700 hover:bg-slate-800 disabled:opacity-50 text-xs font-bold text-slate-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {copiedText ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">전체 리포트 복사됨!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-aqua" />
                  <span>전체 리포트 복사</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={fetchGeminiReport}
            disabled={loading}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-aqua text-slate-950 font-bold text-xs hover:bg-sky-300 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            <span>Gemini 다시 분석하기</span>
          </button>
        </div>
      </div>
    </div>
  );
};
