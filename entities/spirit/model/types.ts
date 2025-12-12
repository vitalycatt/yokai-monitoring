import { ThreatLevel } from '@/shared/config/threat-levels';

export type SpiritStatus = 'Active' | 'Captured';

export interface Spirit {
  id: string;
  name: string;
  threatLevel: ThreatLevel;
  location: string;
  status: SpiritStatus;
}

