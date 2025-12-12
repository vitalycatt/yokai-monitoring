import { useMutation, useQueryClient } from '@tanstack/react-query';
import { spiritApi } from '@/entities/spirit/api/spirit-api';
import type { Spirit } from '@/entities/spirit/model/types';
import type { CaptureSpiritRequest } from '@/entities/spirit/model/schema';

export function useCaptureSpirit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CaptureSpiritRequest) => spiritApi.capture(request),
    
    // Optimistic update
    onMutate: async (request) => {
      // Отменяем исходящие запросы для избежания перезаписи optimistic update
      await queryClient.cancelQueries({ queryKey: ['spirits'] });

      // Сохраняем предыдущее состояние для отката
      const previousSpirits = queryClient.getQueryData<Spirit[]>(['spirits']);

      // Оптимистично обновляем кэш
      queryClient.setQueryData<Spirit[]>(['spirits'], (old) => {
        if (!old) return old;
        return old.map((spirit) =>
          spirit.id === request.spiritId
            ? { ...spirit, status: 'Captured' as const }
            : spirit
        );
      });

      // Возвращаем контекст с предыдущим состоянием для отката
      return { previousSpirits };
    },

    // При ошибке откатываем изменения
    onError: (error, request, context) => {
      if (context?.previousSpirits) {
        queryClient.setQueryData(['spirits'], context.previousSpirits);
      }
    },

    // При успехе или ошибке обновляем данные
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['spirits'] });
    },
  });
}

