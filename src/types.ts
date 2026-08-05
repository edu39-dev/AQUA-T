export type TerrainType = 'crater' | 'canyon' | 'medusae';
export type BaseShape = 'dome' | 'hexagonal' | 'vault';
export type ResourceType = 'water' | 'oxygen' | 'food';

export interface ResourceItem {
  id: ResourceType;
  name: string;
  icon: string;
  description: string;
  color: string;
}

export interface SimulatorState {
  duration: number; // 30 ~ 365 days
  crewCount: number; // 1 ~ 10 members
  terrain: TerrainType;
  baseShape: BaseShape;
  resourcePriorities: ResourceType[];
  isSaved: boolean;
  custom3dLink: string | null;
}

export interface TerrainInfo {
  id: TerrainType;
  name: string;
  tagline: string;
  tempMin: number;
  tempMax: number;
  radiationFactor: number; // multiplier
  dustStormRisk: string;
  description: string;
  advantages: string[];
}

export interface BaseShapeInfo {
  id: BaseShape;
  name: string;
  englishName: string;
  description: string;
  durability: number; // 1-100
  expansionEase: number;
  shelterSpecs: {
    capacity: string;
    shielding: string;
    interiorFurnishings: string[];
    emergencySupplies: string[];
    keyFeatures: string[];
  };
}

export interface ClimateDataPoint {
  hour: number;
  timeLabel: string;
  temp: number; // °C
  radiation: number; // mSv/hr
  isDaytime: boolean;
}
