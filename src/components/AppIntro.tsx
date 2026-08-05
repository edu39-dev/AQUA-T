import React, { useState } from 'react';
import { Target, Layers, HelpCircle, ChevronDown, Rocket, Compass, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ComponentSection {
  id: string;
  title: string;
  subTitle: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export const AppIntro: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('role');

  const sections: ComponentSection[] = [
    {
      id: 'role',
      title: '1. 앱의 역할 (Application Role)',
      subTitle: '극한의 화성 환경 속에서 생존 성공 가능성을 과학적으로 정밀 계산',
      icon: <Target className="w-5 h-5 text-sky-400" />,
      content: (
        <div className="space-y-3 text-sm leading-relaxed text-slate-300">
          <p>
            <strong className="text-white font-semibold">AQUA-T 시뮬레이터</strong>는 화성 이주 및 탐사 대원들이 체류할 기지의 생존 파라미터(체류 기간, 대원 수, 지형, 기지 구조)와 필수 생존 자원(물 → 산소 → 식량)의 우선순위를 기획하고 실시간 시뮬레이션하는 과학적 사전 설계 플랫폼입니다.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-slate-200">위협 사전 감지</h5>
                <p className="text-xs text-slate-400">일교차 145°C, 급격한 밤 한파 및 우주 방사선 피폭에 대한 기지 내구력 시뮬레이션</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 flex items-start gap-2.5">
              <Compass className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-slate-200">자원 분배 최적화</h5>
                <p className="text-xs text-slate-400">대원 수별 최소 소비량 대비물, 산소, 식량 공급 우선순위 자동 연산</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'fields',
      title: '2. 활용되는 분야 (Application Fields)',
      subTitle: '우주 항공 미션 설계부터 극지 공학 교육까지 넓은 활용 스펙트럼',
      icon: <Layers className="w-5 h-5 text-indigo-400" />,
      content: (
        <div className="space-y-3 text-sm leading-relaxed text-slate-300">
          <ul className="space-y-2">
            <li className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
              <span className="px-2 py-0.5 text-xs font-bold bg-sky-500/20 text-sky-300 rounded shrink-0">우주 탐사</span>
              <span><strong>화성 탐사 기지(Mars Habitat) 사전 설계:</strong> NASA 및 ESA 기준 생명유지장치(ECLSS) 자원 소모율을 고려한 기지 구조 선정</span>
            </li>
            <li className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
              <span className="px-2 py-0.5 text-xs font-bold bg-purple-500/20 text-purple-300 rounded shrink-0">극지 공학</span>
              <span><strong>남극 및 무인 오지 생존 시뮬레이션:</strong> 외부 물자 보급이 차단된 극한 환경 내 자원 자급 자족 모델링</span>
            </li>
            <li className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
              <span className="px-2 py-0.5 text-xs font-bold bg-emerald-500/20 text-emerald-300 rounded shrink-0">STEM 교육</span>
              <span><strong>청소년 및 미래 우주 과학인 STEM 교육:</strong> 조건 입력과 조건에 따른 시뮬레이션 결과 및 대피소 도면 탐색 모듈 제공</span>
            </li>
          </ul>
        </div>
      )
    },
    {
      id: 'usage',
      title: '3. 사용법 (How to Use)',
      subTitle: '단계별 입력 → 드래그 자원 배치 → 조건 저장 및 시뮬레이터 가동',
      icon: <HelpCircle className="w-5 h-5 text-emerald-400" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed text-slate-300">
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-300 font-bold flex items-center justify-center text-xs border border-sky-500/30">1</span>
              <h5 className="font-bold text-sm text-white">조건 및 환경 설정</h5>
            </div>
            <p className="text-slate-400">머물 기간(30~365일), 대원 수(1~10명), 화성 지형, 기지 구조(돔/육각/반원통)를 선택합니다.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-300 font-bold flex items-center justify-center text-xs border border-indigo-500/30">2</span>
              <h5 className="font-bold text-sm text-white">자원 우선순위 지정</h5>
            </div>
            <p className="text-slate-400">물, 산소, 식량 3개 항목의 순서를 순위 조정 버튼을 이용하여 1~3순위로 정렬합니다.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 font-bold flex items-center justify-center text-xs border border-emerald-500/30">3</span>
              <h5 className="font-bold text-sm text-white">저장 & 3D 대피소 둘러보기</h5>
            </div>
            <p className="text-slate-400">'저장하기'를 눌러 최종버틸 수 있는 기간을 확인하고, 3D 시뮬레이터 및 비상 대피소 도면을 확인하세요.</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="my-6 rounded-2xl bg-gradient-to-b from-slate-900/90 via-slate-900/60 to-[#0b0f19] border border-slate-800 p-5 md:p-6 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500" />
      
      {/* App Main Banner */}
      <div className="mb-6 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-300 border border-sky-500/20 mb-2">
            <Rocket className="w-3.5 h-3.5" /> MARS BASE CONDITIONAL SIMULATOR
          </span>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-snug">
            "AQUA-T — 화성에서 살아남을 나만의 기지를 미리 설계해보는 시뮬레이터"
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            화성의 145°C 일교차와 방사선 환경 속에서 90일 이상 대원이 자급자족할 수 있는 생존 조건 모델
          </p>
        </div>
      </div>

      {/* Component Tabs - Heading sizes larger for emphasis as required */}
      <div className="space-y-3">
        <div className="text-xs font-mono tracking-widest text-slate-400 uppercase mb-2">
          ▼ 앱 가이드 컴포넌트 (클릭하여 상세보기)
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {sections.map((sec) => {
            const isActive = activeTab === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveTab(isActive ? '' : sec.id)}
                className={`flex items-center justify-between p-4 rounded-xl text-left transition-all border ${
                  isActive
                    ? 'bg-slate-800/90 border-sky-500/60 shadow-[0_0_15px_rgba(56,189,248,0.15)] ring-1 ring-sky-500/30'
                    : 'bg-slate-950/70 border-slate-800/80 hover:bg-slate-800/50 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${isActive ? 'bg-sky-500/20 text-sky-300' : 'bg-slate-800 text-slate-400'}`}>
                    {sec.icon}
                  </div>
                  <div>
                    {/* Component title made explicitly larger than body text */}
                    <h3 className="text-base md:text-lg font-bold text-white tracking-wide">
                      {sec.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 truncate max-w-[200px] sm:max-w-[260px]">
                      {sec.subTitle}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 shrink-0 ${
                    isActive ? 'rotate-180 text-sky-400' : ''
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Content Box */}
        <AnimatePresence mode="wait">
          {activeTab && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-4 p-5 rounded-xl bg-slate-950/90 border border-slate-800/90 shadow-inner"
            >
              {sections.find((s) => s.id === activeTab)?.content}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
