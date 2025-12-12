'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { spiritApi } from '@/entities/spirit/api/spirit-api';
import { SpiritCard } from './SpiritCard';
import { useSpiritEvents } from '@/shared/lib/use-spirit-events';
import styles from './SpiritList.module.scss';

export const SpiritList: React.FC = () => {
  // Подписываемся на SSE события
  useSpiritEvents();

  // Загружаем список духов
  const { data: spirits, isLoading, error } = useQuery({
    queryKey: ['spirits'],
    queryFn: () => spiritApi.getAll(),
  });

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <p>Loading spirits...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>Error loading spirits: {error instanceof Error ? error.message : 'Unknown error'}</p>
      </div>
    );
  }

  if (!spirits || spirits.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No spirits found</p>
      </div>
    );
  }

  return (
    <div className={styles.spiritList}>
      {spirits.map((spirit) => (
        <SpiritCard key={spirit.id} spirit={spirit} />
      ))}
    </div>
  );
};

