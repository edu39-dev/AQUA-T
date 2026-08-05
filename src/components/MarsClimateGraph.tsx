import React, { useState, useEffect } from 'react';
import { Thermometer, Shield, AlertTriangle, Sun, Moon, Info, Activity } from 'lucide-react';
import { HOURLY_CLIMATE_DATA } from '../data/marsData';

export const MarsClimateGraph: React.FC = () => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(6); // default at 12:00
  const [marsTimeHour, setMarsTimeHour] = useState<number>(12);
  const [activeAlert, setActiveAlert] = useState<string>(
    '☀️ 정오 (12:00): 지표면 최고 기온 +20°C 도달. 수경재배 기지 난열 배출 시스템 작동 중.'
  );

  // Simulate ticking Mars Local Time
  useEffect(() => {
    const timer = setInterval(() => {
      setMarsTimeHour((prev) => (prev + 1) % 25);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentData = HOURLY_CLIMATE_DATA.find((d) => d.hour === (hoverIndex !== null ? hoverIndex * 2 : marsTimeHour)) || HOURLY_CLIMATE_DATA[6];

  // Update alert whenever time updates
  useEffect(() => {
    if (currentData.temp <= -100) {
      setActiveAlert(`⚠️ 야간 극저온 한파 경보: 지표면 기온 ${currentData.temp}°C 도달. 단열 레골리스 쉘 및 비상 보온 가열장치 100% 가동 필요.`);
    } else if (currentData.temp >= 15) {
      setActiveAlert(`☀️ 주간 정오 온화 구간: 지표면 기온 +${currentData.temp}°C. 태양광 발전 및 외곽 자원 수집 탐사 적기.`);
    } else {
      setActiveAlert(`전이 구간 (일출/일몰): 지표면 기온 ${currentData.temp}°C. 일교차 145°C에 따른 구조물 열팽창 가스킷 자동 압력 제어 중.`);
    }
  }, [currentData]);

  // SVG Chart Dimensions
  const svgWidth = 800;
  const svgHeight = 320;
  const paddingLeft = 65;
  const paddingRight = 65;
  const paddingTop = 40;
  const paddingBottom = 50;

  const graphWidth = svgWidth - paddingLeft - paddingRight;
  const graphHeight = svgHeight - paddingTop - paddingBottom;

  // Temperature Y scale (+30 to -130°C)
  const tempMin = -130;
  const tempMax = 30;
  const tempToY = (temp: number) => {
    return paddingTop + graphHeight - ((temp - tempMin) / (tempMax - tempMin)) * graphHeight;
  };

  // Hour X scale (0 to 24)
  const hourToX = (hour: number) => {
    return paddingLeft + (hour / 24) * graphWidth;
  };

  // Generate Temperature Curve Path
  const points = HOURLY_CLIMATE_DATA.map((d) => `${hourToX(d.hour)},${tempToY(d.temp)}`).join(' L ');
  const tempPath = `M ${points}`;

  // Area Path for daytime highlight (6h to 18h)
  const dayStartX = hourToX(6);
  const dayEndX = hourToX(18);

  return (
    <div className="my-8 p-5 md:p-7 rounded-2xl bg-[#080d1a] border border-slate-800 shadow-2xl space-y-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-ping" />
            <h3 className="text-base md:text-lg font-bold text-white tracking-wide font-mono">
              화성 실시간 기후 및 방사선 데이터 그래프
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            화성 현지 시간(Mars Local Time) 기준 표면 온도(°C) 및 지표면 지속 방사선(mSv/hr) 노출 수치
          </p>
        </div>

        {/* Live Mars Sol Time Badge */}
        <div className="flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
          <Activity className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-slate-400">화성 시각:</span>
          <span className="font-bold text-sky-300">{String(currentData.hour).padStart(2, '0')}:00 Sol</span>
        </div>
      </div>

      {/* Real-time Abnormal Situation Alert Banner */}
      <div className="p-3.5 rounded-xl bg-slate-950/90 border border-sky-500/40 shadow-inner flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-sky-300 font-mono uppercase tracking-wider">
              실시간 이상 상황 및 기후 변화 감지 탭
            </span>
            <span className="text-[10px] text-slate-400 font-mono">LIVE TELEMETRY</span>
          </div>
          <p className="text-xs text-slate-200 mt-1 font-medium leading-relaxed">
            {activeAlert}
          </p>
        </div>
      </div>

      {/* SVG Interactive Graph */}
      <div className="relative w-full overflow-x-auto bg-[#050811] rounded-xl border border-slate-800/80 p-2">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto min-w-[650px] font-sans">
          <defs>
            {/* Daytime gradient fill */}
            <linearGradient id="dayAreaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0.03" />
            </linearGradient>

            {/* Nighttime gradient fill */}
            <linearGradient id="nightAreaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.02" />
            </linearGradient>

            {/* Temperature curve line gradient */}
            <linearGradient id="tempLineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="25%" stopColor="#f97316" />
              <stop offset="50%" stopColor="#fb923c" />
              <stop offset="75%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>

          {/* Background Grid Lines */}
          {[-120, -90, -60, -30, 0, 30].map((t) => {
            const y = tempToY(t);
            return (
              <g key={t}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={svgWidth - paddingRight}
                  y2={y}
                  stroke="#1e293b"
                  strokeWidth="1"
                  strokeDasharray={t === 0 ? 'none' : '3 3'}
                />
                <text
                  x={paddingLeft - 8}
                  y={y + 4}
                  fill="#94a3b8"
                  fontSize="10"
                  fontFamily="monospace"
                  textAnchor="end"
                >
                  {t > 0 ? `+${t}` : t}°C
                </text>
              </g>
            );
          })}

          {/* Right Y-axis for Radiation (0.00 to 0.05 mSv/hr) */}
          {[0, 0.01, 0.02, 0.03, 0.04, 0.05].map((r) => {
            const y = paddingTop + graphHeight - (r / 0.05) * graphHeight;
            return (
              <g key={r}>
                <text
                  x={svgWidth - paddingRight + 8}
                  y={y + 4}
                  fill="#4ade80"
                  fontSize="10"
                  fontFamily="monospace"
                  textAnchor="start"
                >
                  {r.toFixed(2)}
                </text>
              </g>
            );
          })}

          {/* Night vs Day shading zones */}
          <rect
            x={paddingLeft}
            y={paddingTop}
            width={dayStartX - paddingLeft}
            height={graphHeight}
            fill="url(#nightAreaGradient)"
          />
          <rect
            x={dayStartX}
            y={paddingTop}
            width={dayEndX - dayStartX}
            height={graphHeight}
            fill="url(#dayAreaGradient)"
          />
          <rect
            x={dayEndX}
            y={paddingTop}
            width={svgWidth - paddingRight - dayEndX}
            height={graphHeight}
            fill="url(#nightAreaGradient)"
          />

          {/* Surface Radiation Line (Continuous 0.025 mSv/hr green line as in image) */}
          <line
            x1={paddingLeft}
            y1={paddingTop + graphHeight - (0.025 / 0.05) * graphHeight}
            x2={svgWidth - paddingRight}
            y2={paddingTop + graphHeight - (0.025 / 0.05) * graphHeight}
            stroke="#4ade80"
            strokeWidth="2.5"
          />

          {/* Temperature Curve */}
          <path
            d={tempPath}
            fill="none"
            stroke="url(#tempLineGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Central Callout Banner (Matching Image text "일교차 145°C의 극한 환경") */}
          <g transform={`translate(${svgWidth / 2 - 110}, ${paddingTop + 15})`}>
            <rect
              width="220"
              height="42"
              rx="8"
              fill="#090d16"
              fillOpacity="0.92"
              stroke="#f97316"
              strokeWidth="1.5"
            />
            <text x="110" y="18" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">
              일교차 145°C의 극한 환경
            </text>
            <text x="110" y="32" fill="#cbd5e1" fontSize="9" textAnchor="middle">
              낮에는 영상 20°C / 밤에는 영하 125°C 급격 하강
            </text>
          </g>

          {/* Continuous Radiation Banner (Matching Image text "지속적인 방사선 피폭량 0.025 mSv/hr") */}
          <g transform={`translate(${svgWidth / 2 + 50}, ${paddingTop + 75})`}>
            <rect
              width="210"
              height="38"
              rx="8"
              fill="#090d16"
              fillOpacity="0.9"
              stroke="#4ade80"
              strokeWidth="1.2"
            />
            <text x="105" y="16" fill="#4ade80" fontSize="11" fontWeight="bold" textAnchor="middle">
              지속적인 방사선 피폭량 0.025 mSv/hr
            </text>
            <text x="105" y="30" fill="#94a3b8" fontSize="8.5" textAnchor="middle">
              연간 약 80-330 mSv의 평균 환산 수치
            </text>
          </g>

          {/* Hover points & Interactive Data Dots */}
          {HOURLY_CLIMATE_DATA.map((d, idx) => {
            const x = hourToX(d.hour);
            const y = tempToY(d.temp);
            const isHovered = hoverIndex === idx;

            return (
              <g
                key={d.hour}
                className="cursor-pointer"
                onMouseEnter={() => setHoverIndex(idx)}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 7 : 4}
                  fill={d.temp > 0 ? '#f97316' : '#38bdf8'}
                  stroke="#ffffff"
                  strokeWidth={isHovered ? 2.5 : 1.5}
                />
                {/* X-axis time label */}
                <text
                  x={x}
                  y={svgHeight - paddingBottom + 20}
                  fill={isHovered ? '#38bdf8' : '#94a3b8'}
                  fontSize="10"
                  fontFamily="monospace"
                  textAnchor="middle"
                  fontWeight={isHovered ? 'bold' : 'normal'}
                >
                  {d.hour}시
                </text>
              </g>
            );
          })}

          {/* Axis Labels */}
          <text
            x={20}
            y={paddingTop - 15}
            fill="#cbd5e1"
            fontSize="10"
            fontWeight="bold"
          >
            지표면 온도 (°C)
          </text>
          <text
            x={svgWidth - paddingRight - 20}
            y={paddingTop - 15}
            fill="#4ade80"
            fontSize="10"
            fontWeight="bold"
          >
            지표면 방사선 (mSv/hr)
          </text>
          <text
            x={svgWidth / 2}
            y={svgHeight - 10}
            fill="#94a3b8"
            fontSize="11"
            textAnchor="middle"
            fontWeight="bold"
          >
            화성 현지 시간 (Mars Local Time)
          </text>
        </svg>
      </div>

      {/* Legend & Stats Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400">
            <Sun className="w-5 h-5" />
          </div>
          <div>
            <div className="text-slate-400 text-[11px]">주간 최고 온도</div>
            <div className="font-mono font-bold text-white text-sm">+20°C (12:00 정오)</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
            <Moon className="w-5 h-5" />
          </div>
          <div>
            <div className="text-slate-400 text-[11px]">야간 최저 온도</div>
            <div className="font-mono font-bold text-white text-sm">-125°C (00:00 자정)</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="text-slate-400 text-[11px]">평균 방사선 피폭량</div>
            <div className="font-mono font-bold text-emerald-400 text-sm">0.025 mSv/hr (안정)</div>
          </div>
        </div>
      </div>
    </div>
  );
};
