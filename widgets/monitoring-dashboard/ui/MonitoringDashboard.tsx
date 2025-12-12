'use client';

import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/shared/lib/query-client';
import { SpiritList } from '@/features/spirit-list/ui/SpiritList';
import styles from './MonitoringDashboard.module.scss';

export const MonitoringDashboard: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div className={styles.dashboard}>
        <header className={styles.header}>
          <h1 className={styles.title}>Yokai Monitoring Dashboard</h1>
          <p className={styles.subtitle}>Real-time spiritual anomaly tracking</p>
        </header>
        <main className={styles.main}>
          <SpiritList />
        </main>
      </div>
    </QueryClientProvider>
  );
};

