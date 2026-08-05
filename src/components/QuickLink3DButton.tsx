import React, { useState, useRef, useEffect } from 'react';
import { Box, ExternalLink, Edit3, Link, Check, X, Sparkles, MousePointer } from 'lucide-react';

interface QuickLink3DButtonProps {
  customLink: string | null;
  onSaveLink: (url: string) => void;
  onOpenBuiltIn3D: () => void;
}

export const QuickLink3DButton: React.FC<QuickLink3DButtonProps> = ({
  customLink,
  onSaveLink,
  onOpenBuiltIn3D
}) => {
  const [contextMenuVisible, setContextMenuVisible] = useState<boolean>(false);
  const [contextMenuPos, setContextMenuPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [inputUrl, setInputUrl] = useState<string>('');

  const menuRef = useRef<HTMLDivElement>(null);

  // Close context menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setContextMenuVisible(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenuPos({ x: e.clientX, y: e.clientY });
    setContextMenuVisible(true);
  };

  const handleLeftClick = () => {
    if (customLink && customLink.trim() !== '') {
      let finalUrl = customLink;
      if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
        finalUrl = `https://${finalUrl}`;
      }
      window.open(finalUrl, '_blank', 'noopener,noreferrer');
    } else {
      // If no custom link, open built-in 3D simulation modal!
      onOpenBuiltIn3D();
    }
  };

  const handleOpenInsertModal = () => {
    setInputUrl(customLink || '');
    setIsModalOpen(true);
    setContextMenuVisible(false);
  };

  const handleConfirmSaveLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim() !== '') {
      onSaveLink(inputUrl.trim());
    }
    setIsModalOpen(false);
  };

  return (
    <div className="my-8 flex flex-col items-center justify-center relative">
      {/* 3D Simulator Button */}
      <div className="w-full max-w-xl">
        <button
          type="button"
          onClick={handleLeftClick}
          onContextMenu={handleContextMenu}
          className="w-full group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-r from-sky-950 via-slate-900 to-indigo-950 border-2 border-sky-500/80 hover:border-sky-400 shadow-[0_0_30px_rgba(56,189,248,0.3)] hover:shadow-[0_0_40px_rgba(56,189,248,0.5)] transition-all cursor-pointer text-left"
        >
          {/* Futuristic glowing border highlight */}
          <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-500 text-slate-950 flex items-center justify-center font-bold shadow-lg shadow-sky-500/40 group-hover:scale-110 transition-transform">
                <Box className="w-8 h-8 stroke-[2.2]" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg md:text-xl font-black text-white tracking-wide font-mono">
                    3D 시뮬레이터 바로 가기
                  </span>
                  <Sparkles className="w-4 h-4 text-sky-400 animate-bounce" />
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  {customLink ? (
                    <span className="text-sky-300 font-mono">🔗 설정된 외부 3D 모델: {customLink}</span>
                  ) : (
                    <span>좌클릭: 3D 기지 시뮬레이터 가동 | 우클릭: 커스텀 URL 링크 설정</span>
                  )}
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700 text-xs font-mono text-sky-300 shrink-0">
              <MousePointer className="w-3.5 h-3.5" />
              <span>우클릭 메뉴 가능</span>
            </div>
          </div>
        </button>
      </div>

      {/* Context Menu (Right-click) */}
      {contextMenuVisible && (
        <div
          ref={menuRef}
          style={{ top: contextMenuPos.y, left: contextMenuPos.x }}
          className="fixed z-50 w-52 bg-slate-950 border border-slate-700 rounded-xl shadow-2xl py-1.5 text-xs font-sans text-slate-200 divide-y divide-slate-800 animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="px-3 py-1.5 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
            3D 시뮬레이터 메뉴
          </div>

          <div className="py-1">
            {customLink ? (
              <button
                type="button"
                onClick={handleOpenInsertModal}
                className="w-full text-left px-3.5 py-2 hover:bg-slate-800 text-sky-300 font-semibold flex items-center gap-2 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>링크 수정하기</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleOpenInsertModal}
                className="w-full text-left px-3.5 py-2 hover:bg-slate-800 text-sky-300 font-semibold flex items-center gap-2 cursor-pointer"
              >
                <Link className="w-3.5 h-3.5" />
                <span>링크 삽입하기</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleLeftClick}
              className="w-full text-left px-3.5 py-2 hover:bg-slate-800 text-emerald-400 font-semibold flex items-center gap-2 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>링크에 들어가기 (3D 실행)</span>
            </button>
          </div>
        </div>
      )}

      {/* Insert / Edit URL Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 space-y-4 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-sky-500/20 text-sky-400">
                <Link className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">
                3D 시뮬레이터 링크 {customLink ? '수정' : '삽입'}
              </h3>
            </div>

            <p className="text-xs text-slate-400">
              연동하고자 하는 외부 3D 기지 모델(예: Sketchfab, Spline, Matterport, WebGL URL 등)의 주소를 입력하세요.
            </p>

            <form onSubmit={handleConfirmSaveLink} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">URL 입력</label>
                <input
                  type="text"
                  placeholder="https://my-3d-mars-base.com"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:border-sky-400 focus:outline-none"
                  autoFocus
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>확인 (고정 저장)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
