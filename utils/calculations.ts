import { EXPERIMENTAL_DATA, MAX_WEAR_LIMIT_G, OPERATING_HOURS_YEAR } from '../constants';
import { SimulationParams, SimulationResult } from '../types';

// Linear interpolation helper
const lerp = (x: number, x0: number, x1: number, y0: number, y1: number): number => {
  if (x1 === x0) return y0;
  return y0 + ((x - x0) * (y1 - y0)) / (x1 - x0);
};

export const calculateSimulation = (params: SimulationParams): SimulationResult => {
  // 1. Filter data relevant to Medium, Abrasive AND Angle
  const relevantData = EXPERIMENTAL_DATA.filter(
    (d) => d.medium === params.medium && d.abrasive === params.abrasive && d.angle === params.angle
  ).sort((a, b) => a.velocity - b.velocity);

  let baucastWear = 0;
  let competitorWear = 0;

  // 2. Interpolate based on Velocity
  if (relevantData.length >= 2) {
    const minV = relevantData[0].velocity;
    const maxV = relevantData[relevantData.length - 1].velocity;

    if (params.velocity <= minV) {
      baucastWear = relevantData[0].baucastLoss;
      competitorWear = relevantData[0].competitorLoss;
    } else if (params.velocity >= maxV) {
      const last = relevantData[relevantData.length - 1];
      const secondLast = relevantData[relevantData.length - 2];
      // Linear extrapolation for high speeds
      baucastWear = lerp(params.velocity, secondLast.velocity, last.velocity, secondLast.baucastLoss, last.baucastLoss);
      competitorWear = lerp(params.velocity, secondLast.velocity, last.velocity, secondLast.competitorLoss, last.competitorLoss);
    } else {
      // Find bounding points
      for (let i = 0; i < relevantData.length - 1; i++) {
        const p1 = relevantData[i];
        const p2 = relevantData[i + 1];
        if (params.velocity >= p1.velocity && params.velocity <= p2.velocity) {
          baucastWear = lerp(params.velocity, p1.velocity, p2.velocity, p1.baucastLoss, p2.baucastLoss);
          competitorWear = lerp(params.velocity, p1.velocity, p2.velocity, p1.competitorLoss, p2.competitorLoss);
          break;
        }
      }
    }
  } else {
    // Fallback shouldn't happen with full dataset, but safety net
    baucastWear = 5;
    competitorWear = 6;
  }

  // 3. Derived Metrics
  const improvement = ((competitorWear - baucastWear) / competitorWear) * 100;

  // Experiment is 2 hours (120 mins). Rate = Loss / 2
  const baucastRatePerHour = baucastWear / 2;
  const competitorRatePerHour = competitorWear / 2;

  const baucastLife = MAX_WEAR_LIMIT_G / baucastRatePerHour;
  const competitorLife = MAX_WEAR_LIMIT_G / competitorRatePerHour;

  const baucastEvents = OPERATING_HOURS_YEAR / baucastLife;
  const competitorEvents = OPERATING_HOURS_YEAR / competitorLife;

  return {
    baucastWear,
    competitorWear,
    improvementPercentage: improvement,
    projectedLifeHours: {
      baucast: Math.round(baucastLife),
      competitor: Math.round(competitorLife),
    },
    maintenanceEventsPerYear: {
      baucast: parseFloat(baucastEvents.toFixed(1)),
      competitor: parseFloat(competitorEvents.toFixed(1)),
    },
  };
};
