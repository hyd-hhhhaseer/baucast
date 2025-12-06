import { Abrasive, ExperimentDataPoint, Medium, Scenario } from './types';

// Exact data from CSV
export const EXPERIMENTAL_DATA: ExperimentDataPoint[] = [
  // --- Seawater + Quartz (Rows 1-6) ---
  { medium: Medium.SEAWATER, abrasive: Abrasive.QUARTZ, angle: 45, velocity: 1.0, baucastLoss: 2.45, competitorLoss: 3.1 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.QUARTZ, angle: 45, velocity: 1.5, baucastLoss: 5.5, competitorLoss: 6.95 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.QUARTZ, angle: 45, velocity: 2.0, baucastLoss: 9.85, competitorLoss: 12.45 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.QUARTZ, angle: 60, velocity: 1.0, baucastLoss: 2.85, competitorLoss: 3.55 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.QUARTZ, angle: 60, velocity: 1.5, baucastLoss: 6.65, competitorLoss: 8.35 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.QUARTZ, angle: 60, velocity: 2.0, baucastLoss: 11.85, competitorLoss: 14.95 },

  // --- Freshwater + Quartz (Rows 7-12) ---
  { medium: Medium.FRESHWATER, abrasive: Abrasive.QUARTZ, angle: 45, velocity: 1.0, baucastLoss: 1.95, competitorLoss: 2.45 },
  { medium: Medium.FRESHWATER, abrasive: Abrasive.QUARTZ, angle: 45, velocity: 1.5, baucastLoss: 4.35, competitorLoss: 5.45 },
  { medium: Medium.FRESHWATER, abrasive: Abrasive.QUARTZ, angle: 45, velocity: 2.0, baucastLoss: 7.85, competitorLoss: 9.85 },
  { medium: Medium.FRESHWATER, abrasive: Abrasive.QUARTZ, angle: 60, velocity: 1.0, baucastLoss: 2.25, competitorLoss: 2.82 },
  { medium: Medium.FRESHWATER, abrasive: Abrasive.QUARTZ, angle: 60, velocity: 1.5, baucastLoss: 5.25, competitorLoss: 6.6 },
  { medium: Medium.FRESHWATER, abrasive: Abrasive.QUARTZ, angle: 60, velocity: 2.0, baucastLoss: 9.45, competitorLoss: 11.85 },

  // --- Seawater + Coral (Rows 13-18) ---
  { medium: Medium.SEAWATER, abrasive: Abrasive.CORAL, angle: 45, velocity: 1.0, baucastLoss: 1.35, competitorLoss: 1.7 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.CORAL, angle: 45, velocity: 1.5, baucastLoss: 3.15, competitorLoss: 3.95 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.CORAL, angle: 45, velocity: 2.0, baucastLoss: 5.65, competitorLoss: 7.1 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.CORAL, angle: 60, velocity: 1.0, baucastLoss: 1.55, competitorLoss: 1.95 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.CORAL, angle: 60, velocity: 1.5, baucastLoss: 3.65, competitorLoss: 4.6 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.CORAL, angle: 60, velocity: 2.0, baucastLoss: 6.55, competitorLoss: 8.25 },

  // --- Freshwater + Coral (Rows 19-24) ---
  { medium: Medium.FRESHWATER, abrasive: Abrasive.CORAL, angle: 45, velocity: 1.0, baucastLoss: 0.95, competitorLoss: 1.2 },
  { medium: Medium.FRESHWATER, abrasive: Abrasive.CORAL, angle: 45, velocity: 1.5, baucastLoss: 2.25, competitorLoss: 2.85 },
  { medium: Medium.FRESHWATER, abrasive: Abrasive.CORAL, angle: 45, velocity: 2.0, baucastLoss: 4.05, competitorLoss: 5.1 },
  { medium: Medium.FRESHWATER, abrasive: Abrasive.CORAL, angle: 60, velocity: 1.0, baucastLoss: 1.15, competitorLoss: 1.45 },
  { medium: Medium.FRESHWATER, abrasive: Abrasive.CORAL, angle: 60, velocity: 1.5, baucastLoss: 2.65, competitorLoss: 3.35 },
  { medium: Medium.FRESHWATER, abrasive: Abrasive.CORAL, angle: 60, velocity: 2.0, baucastLoss: 4.75, competitorLoss: 5.95 },

  // --- Seawater (Artificial) + Clay (Rows 25-30) ---
  { medium: Medium.SEAWATER, abrasive: Abrasive.CLAY, angle: 45, velocity: 1.0, baucastLoss: 0.55, competitorLoss: 0.7 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.CLAY, angle: 45, velocity: 1.5, baucastLoss: 1.25, competitorLoss: 1.58 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.CLAY, angle: 45, velocity: 2.0, baucastLoss: 2.15, competitorLoss: 2.7 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.CLAY, angle: 60, velocity: 1.0, baucastLoss: 0.65, competitorLoss: 0.82 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.CLAY, angle: 60, velocity: 1.5, baucastLoss: 1.45, competitorLoss: 1.82 },
  { medium: Medium.SEAWATER, abrasive: Abrasive.CLAY, angle: 60, velocity: 2.0, baucastLoss: 2.55, competitorLoss: 3.2 },
];

export const MAX_WEAR_LIMIT_G = 500;
export const OPERATING_HOURS_YEAR = 8000;

export const SCENARIOS: Scenario[] = [
  {
    id: 'offshore',
    title: '远海疏浚工况',
    subtitle: 'Offshore Dredging',
    description: '针对高盐雾、珊瑚礁盘作业环境。\nHigh salt spray, coral reef environments.',
    iconName: 'anchor',
    params: {
      medium: Medium.SEAWATER,
      abrasive: Abrasive.CORAL,
      angle: 45
    }
  },
  {
    id: 'river',
    title: '内河采砂工况',
    subtitle: 'River Mining',
    description: '针对高硬度石英砂、卵石冲击环境。\nHigh hardness quartz sand, pebble impact.',
    iconName: 'mountain',
    params: {
      medium: Medium.FRESHWATER,
      abrasive: Abrasive.QUARTZ,
      angle: 60
    }
  },
  {
    id: 'slurry',
    title: '渣浆输送工况',
    subtitle: 'Slurry Transport',
    description: '针对高浓度、粘性流体冲蚀环境。\nHigh concentration, viscous fluid erosion.',
    iconName: 'workflow',
    params: {
      medium: Medium.SEAWATER,
      abrasive: Abrasive.CLAY,
      angle: 60
    }
  }
];

export const DUTY_LEVELS = {
  1: { velocity: 1.0, label: '标准 Standard' },
  2: { velocity: 1.5, label: '重载 Heavy' },
  3: { velocity: 2.0, label: '极端 Extreme' }
};