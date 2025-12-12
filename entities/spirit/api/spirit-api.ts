import { apiClient } from '@/shared/lib/api-client';
import { Spirit, CaptureSpiritRequest, CaptureSpiritResponse } from '../model/schema';

export const spiritApi = {
  getAll: async (): Promise<Spirit[]> => {
    return apiClient<Spirit[]>('/api/spirits');
  },

  capture: async (request: CaptureSpiritRequest): Promise<CaptureSpiritResponse> => {
    return apiClient<CaptureSpiritResponse>('/api/spirits/capture', {
      method: 'PATCH',
      body: JSON.stringify(request),
    });
  },
};

