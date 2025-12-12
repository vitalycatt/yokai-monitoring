export type ThreatLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export const THREAT_LEVEL_COLORS: Record<ThreatLevel, string> = {
  Low: '#22c55e',      // зеленый
  Medium: '#eab308',   // желтый
  High: '#f97316',     // оранжевый
  Critical: '#ef4444', // красный
};

export const THREAT_LEVEL_LABELS: Record<ThreatLevel, string> = {
  Low: 'Low',
  Medium: 'Medium',
  High: 'High',
  Critical: 'Critical',
};

