export enum Medium {
  SEAWATER = 'Seawater',
  FRESHWATER = 'Freshwater',
}

export enum Abrasive {
  QUARTZ = 'Quartz Sand',
  CORAL = 'Coral Sand',
  CLAY = 'Clay',
}

export type ImpactAngle = 45 | 60;

export interface SimulationParams {
  medium: Medium;
  abrasive: Abrasive;
  angle: ImpactAngle;
  velocity: number; // m/s
}

export interface ExperimentDataPoint {
  medium: Medium;
  abrasive: Abrasive;
  angle: number;
  velocity: number;
  baucastLoss: number; // g
  competitorLoss: number; // g
}

export interface SimulationResult {
  baucastWear: number;
  competitorWear: number;
  improvementPercentage: number;
  projectedLifeHours: {
    baucast: number;
    competitor: number;
  };
  maintenanceEventsPerYear: {
    baucast: number;
    competitor: number;
  };
}

export interface Scenario {
  id: string;
  title: string;
  subtitle: string; // "Offshore Dredging"
  description: string;
  iconName: 'anchor' | 'mountain' | 'workflow';
  params: {
    medium: Medium;
    abrasive: Abrasive;
    angle: ImpactAngle;
  };
}

export type DutyLevel = 1 | 2 | 3;
