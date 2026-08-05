import React, { useState, useEffect } from 'react';
import { SimulatorState, ResourceType, TerrainType, BaseShape } from './types';
import { Header } from './components/Header';
import { AppIntro } from './components/AppIntro';
import { TabStepIndicator } from './components/TabStepIndicator';
import { Tab1Settings } from './components/Tab1Settings';
import { Tab2Priorities } from './components/Tab2Priorities';
import { Tab3Results } from './components/Tab3Results';
import { MarsClimateGraph } from './components/MarsClimateGraph';
import { QuickLink3DButton } from './components/QuickLink3DButton';
import { BuiltIn3dViewerModal } from './components/BuiltIn3dViewerModal';
import { EmergencyShelterModal } from './components/EmergencyShelterModal';
import { GeminiShareModal } from './components/GeminiShareModal';
import { Shield, Sparkles, Box, Radio } from 'lucide-react';

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Integrated Shared State Object across Tab 1 ~ 3
  const [state, setState] = useState<SimulatorState>({
    duration: 90,
    crewCount: 4,
    terrain: 'crater',
    baseShape: 'dome',
    resourcePriorities: ['water', 'oxygen', 'food'],
    isSaved: false,
    custom3dLink: null
  });

  // Modal Visibility States
  const [is3dModalOpen, setIs3dModalOpen] = useState<boolean>(false);
  const [isShelterModalOpen, setIsShelterModalOpen] = useState<boolean>(false);
  const [isGeminiModalOpen, setIsGeminiModalOpen] = useState<boolean>(false);
  const [isSharedFromUrl, setIsSharedFromUrl] = useState<boolean>(false);

  // Check URL query parameters for shared simulator states on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('shared') || params.has('duration')) {
      const duration = parseInt(params.get('duration') || '90', 10);
      const crewCount = parseInt(params.get('crew') || '4', 10);
      const terrain = (params.get('terrain') || 'crater') as TerrainType;
      const baseShape = (params.get('shape') || 'dome') as BaseShape;
      const prioStr = params.get('prio');
      const resourcePriorities: ResourceType[] = prioStr
        ? (prioStr.split(',') as ResourceType[])
        : ['water', 'oxygen', 'food'];

      setState((prev) => ({
        ...prev,
        duration: isNaN(duration) ? 90 : duration,
        crewCount: isNaN(crewCount) ? 4 : crewCount,
        terrain: ['crater', 'medusae', 'canyon'].includes(terrain) ? terrain : 'crater',
        baseShape: ['dome', 'hexagonal', 'vault'].includes(baseShape) ? baseShape : 'dome',
        resourcePriorities,
      }));

      setIsSharedFromUrl(true);
      setCurrentStep(3); // Jump to Results step for shared state
      setIsGeminiModalOpen(true); // Automatically open Gemini Report for shared users
    }
  }, []);

  const updateState = (updates: Partial<SimulatorState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const handleSave3dLink = (url: string) => {
    updateState({ custom3dLink: url });
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* Header */}
      <Header currentStep={currentStep} onOpenGeminiModal={() => setIsGeminiModalOpen(true)} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* App Intro Guide Component */}
        <AppIntro />

        {/* Wizard Step Indicator (1/3, 2/3, 3/3) */}
        <TabStepIndicator currentTab={currentStep} onTabClick={(step) => setCurrentStep(step)} />

        {/* Wizard Step Views */}
        <div className="transition-all duration-300">
          {currentStep === 1 && (
            <Tab1Settings
              state={state}
              updateState={updateState}
              onNext={() => setCurrentStep(2)}
            />
          )}

          {currentStep === 2 && (
            <Tab2Priorities
              state={state}
              updateState={updateState}
              onPrev={() => setCurrentStep(1)}
              onNext={() => setCurrentStep(3)}
            />
          )}

          {currentStep === 3 && (
            <Tab3Results
              state={state}
              updateState={updateState}
              onPrev={() => setCurrentStep(2)}
              onOpen3dModal={() => setIs3dModalOpen(true)}
              onOpenShelterModal={() => setIsShelterModalOpen(true)}
              onOpenGeminiModal={() => setIsGeminiModalOpen(true)}
            />
          )}
        </div>

        {/* Real-time Mars Climate & Radiation Graph Section */}
        <MarsClimateGraph />

        {/* 3D Simulator Quick Link Button with Right-click Menu */}
        <QuickLink3DButton
          customLink={state.custom3dLink}
          onSaveLink={handleSave3dLink}
          onOpenBuiltIn3D={() => setIs3dModalOpen(true)}
        />

        {/* Emergency Shelter Section Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <Shield className="w-5 h-5 text-orange-400" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                비상 대피소 도면 둘러보기
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              현재 선택된 기지 형태({state.baseShape === 'dome' ? '반구 돔형' : state.baseShape === 'hexagonal' ? '육각형' : '반원통형'}) 및 3가지 형태별 비상 대피소 도면과 내부 물자 인테리어
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsShelterModalOpen(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all shrink-0 cursor-pointer flex items-center gap-2"
          >
            <span>비상 대피소 도면 열기</span>
            <Box className="w-4 h-4" />
          </button>
        </div>
      </main>

      {/* Built-in Interactive 3D Viewer Modal */}
      <BuiltIn3dViewerModal
        baseShape={state.baseShape}
        terrain={state.terrain}
        isOpen={is3dModalOpen}
        onClose={() => setIs3dModalOpen(false)}
      />

      {/* Emergency Shelter Blueprints CAD Modal */}
      <EmergencyShelterModal
        currentBaseShape={state.baseShape}
        isOpen={isShelterModalOpen}
        onClose={() => setIsShelterModalOpen(false)}
      />

      {/* Gemini AI Share Report Modal */}
      <GeminiShareModal
        state={state}
        isOpen={isGeminiModalOpen}
        onClose={() => setIsGeminiModalOpen(false)}
        isSharedFromUrl={isSharedFromUrl}
      />

      {/* Footer */}
      <footer className="mt-12 bg-[#02050e] border-t border-slate-800/80 py-8 px-4 text-center text-xs text-slate-500 space-y-2">
        <div className="flex items-center justify-center gap-2 font-mono text-slate-400">
          <Radio className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="font-bold text-slate-300">AQUA-T MARS SURVIVAL SIMULATOR ENGINE</span>
        </div>
        <p className="text-slate-500 max-w-xl mx-auto">
          "AQUA-T — 화성에서 살아남을 나만의 기지를 미리 설계해보는 시뮬레이터" | 90일 체류 조건 연산 알고리즘 및 지표면 방사선 데이터 피드
        </p>
        <p className="text-[11px] font-mono text-slate-600">
          © 2026 AQUA-T Systems. Built for Mars Exploration and Life Support Science.
        </p>
      </footer>
    </div>
  );
}
