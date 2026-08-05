import { TerrainInfo, BaseShapeInfo, ResourceItem } from '../types';

export const TERRAINS: Record<string, TerrainInfo> = {
  crater: {
    id: 'crater',
    name: '충돌구 및 분지 (Gale Crater)',
    tagline: '태양 방사선 차폐 효과 우수 & 암석층 지반',
    tempMin: -120,
    tempMax: 15,
    radiationFactor: 0.85,
    dustStormRisk: '중등도',
    description: '크레이터 rim이 강한 모래폭풍과 우주 방사선을 일부 막아주며 지반 안정성이 높아 모듈형 기지 구축에 최적입니다.',
    advantages: ['자연 방사선 차폐력 +15%', '지반 침하 위험 낮음', '지하 수빙 탐사 용이']
  },
  canyon: {
    id: 'canyon',
    name: '협곡 (Valles Marineris)',
    tagline: '극심한 일교차 차단 & 대기 밀도 상대적 양호',
    tempMin: -105,
    tempMax: 20,
    radiationFactor: 0.75,
    dustStormRisk: '높음',
    description: '수평 깊이가 깊어 대기압이 평지보다 높아 열 보존에 유리하지만, 국지적 대형 모래폭풍 발생 가능성이 있습니다.',
    advantages: ['주간 영하 온도 완화', '대기압 이점 (+10%)', '수직 절벽 활용 가능']
  },
  medusae: {
    id: 'medusae',
    name: '메두사 포새 형성층 (Medusae Fossae)',
    tagline: '풍부한 수빙(Water Ice) 매장지 & 퇴적지층',
    tempMin: -125,
    tempMax: 10,
    radiationFactor: 1.1,
    dustStormRisk: '매우 높음',
    description: '지하 수빙이 풍부하여 물 추출 생산성이 극대화되는 반면, 퇴적 먼지층으로 인해 구조물 고정 및 방사선 차폐 추가 처리가 필요합니다.',
    advantages: ['물 추출 생산성 +40%', '식량 수경재배 원활', '자원 자급율 극대화']
  }
};

export const BASE_SHAPES: Record<string, BaseShapeInfo> = {
  dome: {
    id: 'dome',
    name: '반구 돔형',
    englishName: 'Hemispherical Geodesic Dome',
    description: '기압 내부 응력이 구면 전체로 균일하게 분산되어 화성 강풍 및 내압에 가장 안정적인 전천후 돔 구조입니다.',
    durability: 95,
    expansionEase: 80,
    shelterSpecs: {
      capacity: '최대 10명 수용 가능 (비상 시 확장 모듈 연동)',
      shielding: '3중 레골리스 돔 패널 + 수소 함유 폴리머 이중 차폐',
      interiorFurnishings: [
        '밀폐형 생명유지 중앙 코어',
        '360도 경보 통제 모니터링 콘솔',
        '수직 2단 음압 이중 에어락',
        '모듈형 생체 신호 침상 (4-10인)',
        '수경재배 가공 파이프라인'
      ],
      emergencySupplies: [
        '고농축 산소 캐니스터 120일분',
        '재생수 정화 카트리지 36개',
        '동결건조 생존식량 180Sol분',
        '비상 의료 바이탈 키트 & 복사선 수신기',
        '독립형 가량 리튬-항균 배터리팩 (120kWh)'
      ],
      keyFeatures: [
        '곡면 공기역학 구조로 초속 40m 화성 모래폭풍 내구성 극대화',
        '상부 에어로젤 창으로 자연광 채광 및 내부 수경재배 연동',
        '하부 지하 보존실로 방사선 피폭 직후 최우선 대피 가능'
      ]
    }
  },
  hexagonal: {
    id: 'hexagonal',
    name: '육각형 형태',
    englishName: 'Honeycomb Modular Hexagonal Matrix',
    description: '벌집 모듈형 구조로 측면 결합이 용이하며, 구역 격리를 통해 특정 파손 발생 시 비상 대피소를 완벽하게 독립 차단할 수 있습니다.',
    durability: 90,
    expansionEase: 98,
    shelterSpecs: {
      capacity: '모듈당 4명 / 셀 연결 시 최대 12명',
      shielding: '티타늄-알루미늄 합성 격벽 + 샌드위치 진공 단열층',
      interiorFurnishings: [
        '독립 셀 차단용 수압 격벽 바이패스 문',
        '중앙 메인 모듈 컨트롤 데스크',
        '자가 순환형 대기 리사이클러',
        '개별 방사선 차단 수면 캡슐',
        '생존물자 자동 분출 랙'
      ],
      emergencySupplies: [
        '모듈별 고압 산소 탱크 (각 40일분)',
        '정수 역오스모스 필터 세트',
        '압축 영양 큐브 200팩',
        '휴대용 방사선 자외선 측정기 & 방호복',
        '백업 수소 연료전지 셀'
      ],
      keyFeatures: [
        '격벽 완전 봉쇄(Zone Containment)로 공기 누출 사고 피해 최소화',
        '대원 수 증가 시 손쉽게 Hex 모듈 추가 증축 가능',
        '대피소 내부 모듈식 가구 배치로 공간 효율성 최상'
      ]
    }
  },
  vault: {
    id: 'vault',
    name: '반원통형 형태',
    englishName: 'Subterranean Vault Arch',
    description: '아치 터널형 구조로 화성 토양(Regolith)을 상부에 두껍게 덮어 태양 방사선 및 운석 충격 차폐 성능이 극대화된 구조입니다.',
    durability: 98,
    expansionEase: 88,
    shelterSpecs: {
      capacity: '중앙 터널 구조로 최대 10명 수용',
      shielding: '2.5m 레골리스 압축 토양층 + 하스텔로이 합금 아치',
      interiorFurnishings: [
        '직선형 비상 통로 및 LED 유도등',
        '아치형 천장 생명유지 배관 시스템',
        '중앙 집중식 물 순환 저장 탱크 (20,000L)',
        '대형 산소 재생 분해장치',
        '체력 유지용 저중력 훈련 장비'
      ],
      emergencySupplies: [
        '대용량 산소 발생기 및 여분 유닛',
        '대형 자급식 물 저장탱크 연동',
        '장기 보존 MRE 비상식량 300상자',
        '전체 대원용 산소 호흡 마스크 및 수심용 키트',
        '소형 소형 원자로/지열 변환 백업 전원'
      ],
      keyFeatures: [
        '상부 토양 차폐층 덕분에 연간 방사선 피폭량 90% 이상 절감',
        '내부 높이가 높아 복층 구조 활용 가능',
        '극심한 야간 영하 125°C 한파 속에서 가장 높은 보온성 유지'
      ]
    }
  }
};

export const INITIAL_RESOURCES: ResourceItem[] = [
  {
    id: 'water',
    name: '물 (Water)',
    icon: 'Droplet',
    description: '음용수, 음용, 수경재배 및 수소 산소 전기분해의 근간 자원',
    color: 'from-sky-500 to-blue-600'
  },
  {
    id: 'oxygen',
    name: '산소 (Oxygen)',
    icon: 'Wind',
    description: '대원 호흡 및 기지 내 기압 유지, 호흡기 질환 예방 필수 자원',
    color: 'from-cyan-400 to-teal-500'
  },
  {
    id: 'food',
    name: '식량 (Food)',
    icon: 'Utensils',
    description: '대원의 체력 유지, 면역력 및 신체 대사 활동의 근원',
    color: 'from-amber-400 to-orange-500'
  }
];

export const HOURLY_CLIMATE_DATA = [
  { hour: 0, timeLabel: '00:00 (자정)', temp: -125, radiation: 0.025, isDaytime: false },
  { hour: 2, timeLabel: '02:00', temp: -123, radiation: 0.025, isDaytime: false },
  { hour: 4, timeLabel: '04:00', temp: -120, radiation: 0.025, isDaytime: false },
  { hour: 6, timeLabel: '06:00 (일출)', temp: -85, radiation: 0.025, isDaytime: true },
  { hour: 8, timeLabel: '08:00', temp: -35, radiation: 0.025, isDaytime: true },
  { hour: 10, timeLabel: '10:00', temp: 5, radiation: 0.025, isDaytime: true },
  { hour: 12, timeLabel: '12:00 (정오)', temp: 20, radiation: 0.025, isDaytime: true },
  { hour: 14, timeLabel: '14:00', temp: 15, radiation: 0.025, isDaytime: true },
  { hour: 16, timeLabel: '16:00', temp: -10, radiation: 0.025, isDaytime: true },
  { hour: 18, timeLabel: '18:00 (일몰)', temp: -60, radiation: 0.025, isDaytime: false },
  { hour: 20, timeLabel: '20:00', temp: -105, radiation: 0.025, isDaytime: false },
  { hour: 22, timeLabel: '22:00', temp: -120, radiation: 0.025, isDaytime: false },
  { hour: 24, timeLabel: '24:00 (자정)', temp: -125, radiation: 0.025, isDaytime: false }
];
