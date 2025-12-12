import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { Spirit } from '@/entities/spirit/model/types';

interface ThreatLevelUpdatedEvent {
  type: 'threat-level-updated';
  spiritId: string;
  newThreatLevel: string;
  spirit: Spirit;
}

interface HeartbeatEvent {
  type: 'heartbeat';
  timestamp: number;
}

type SpiritEvent = ThreatLevelUpdatedEvent | HeartbeatEvent;

export function useSpiritEvents() {
  const queryClient = useQueryClient();
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    // Создаем подключение к SSE
    const eventSource = new EventSource('/api/events');
    eventSourceRef.current = eventSource;

    eventSource.onmessage = (event) => {
      try {
        const data: SpiritEvent = JSON.parse(event.data);

        if (data.type === 'threat-level-updated') {
          // Обновляем кэш TanStack Query
          queryClient.setQueryData<Spirit[]>(['spirits'], (oldData) => {
            if (!oldData) return oldData;

            return oldData.map((spirit) =>
              spirit.id === data.spiritId
                ? { ...spirit, threatLevel: data.spirit.threatLevel }
                : spirit
            );
          });
        }
        // Heartbeat события игнорируем
      } catch (error) {
        console.error('Error parsing SSE event:', error);
      }
    };

    eventSource.onerror = (error) => {
      console.error('SSE connection error:', error);
      // Переподключение происходит автоматически при закрытии соединения
      // EventSource автоматически переподключается
    };

    return () => {
      eventSource.close();
      eventSourceRef.current = null;
    };
  }, [queryClient]);
}

