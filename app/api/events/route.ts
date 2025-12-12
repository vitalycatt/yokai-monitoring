import { NextRequest } from 'next/server';
import { spirits } from '../spirits/route';
import type { ThreatLevel } from '@/shared/config/threat-levels';

const THREAT_LEVELS: ThreatLevel[] = ['Low', 'Medium', 'High', 'Critical'];

export async function GET(request: NextRequest) {
  // Создаем ReadableStream для SSE
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      
      // Отправляем начальное сообщение для установки соединения
      const sendEvent = (data: object) => {
        const message = `data: ${JSON.stringify(data)}\n\n`;
        controller.enqueue(encoder.encode(message));
      };

      // Отправляем heartbeat каждые 30 секунд для поддержания соединения
      const heartbeatInterval = setInterval(() => {
        sendEvent({ type: 'heartbeat', timestamp: Date.now() });
      }, 30000);

      // Обновляем уровень угрозы случайного духа каждые 5 секунд
      const updateInterval = setInterval(() => {
        const spiritsList = Array.from(spirits.values());
        const activeSpirits = spiritsList.filter(s => s.status === 'Active');
        
        if (activeSpirits.length === 0) {
          return;
        }

        // Выбираем случайного активного духа
        const randomSpirit = activeSpirits[Math.floor(Math.random() * activeSpirits.length)];
        
        // Выбираем случайный новый уровень угрозы (может быть тот же самый)
        const newThreatLevel = THREAT_LEVELS[Math.floor(Math.random() * THREAT_LEVELS.length)];
        
        // Обновляем духа в памяти
        const updatedSpirit = {
          ...randomSpirit,
          threatLevel: newThreatLevel,
        };
        
        spirits.set(randomSpirit.id, updatedSpirit);
        
        // Отправляем событие клиенту
        sendEvent({
          type: 'threat-level-updated',
          spiritId: randomSpirit.id,
          newThreatLevel: newThreatLevel,
          spirit: updatedSpirit,
        });
      }, 5000);

      // Обработка закрытия соединения
      request.signal.addEventListener('abort', () => {
        clearInterval(updateInterval);
        clearInterval(heartbeatInterval);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no', // Отключаем буферизацию для nginx
    },
  });
}

