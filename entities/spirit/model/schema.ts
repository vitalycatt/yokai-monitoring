import { z } from 'zod';
import { ThreatLevel } from '@/shared/config/threat-levels';

export const ThreatLevelSchema = z.enum(['Low', 'Medium', 'High', 'Critical']);

export const SpiritStatusSchema = z.enum(['Active', 'Captured']);

export const SpiritSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  threatLevel: ThreatLevelSchema,
  location: z.string().min(1),
  status: SpiritStatusSchema,
});

export const SpiritsListSchema = z.array(SpiritSchema);

export const CaptureSpiritRequestSchema = z.object({
  spiritId: z.string(),
});

export const CaptureSpiritResponseSchema = z.object({
  success: z.boolean(),
  spirit: SpiritSchema,
});

export type Spirit = z.infer<typeof SpiritSchema>;
export type CaptureSpiritRequest = z.infer<typeof CaptureSpiritRequestSchema>;
export type CaptureSpiritResponse = z.infer<typeof CaptureSpiritResponseSchema>;

