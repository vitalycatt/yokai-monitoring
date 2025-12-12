'use client';

import React from 'react';
import { Card } from '@/shared/ui/Card/Card';
import { Badge } from '@/shared/ui/Badge/Badge';
import { CaptureButton } from '@/features/capture-spirit/ui/CaptureButton';
import type { Spirit } from '@/entities/spirit/model/types';
import styles from './SpiritCard.module.scss';

interface SpiritCardProps {
  spirit: Spirit;
}

export const SpiritCard: React.FC<SpiritCardProps> = ({ spirit }) => {
  return (
    <Card className={styles.spiritCard}>
      <div className={styles.header}>
        <h3 className={styles.name}>{spirit.name}</h3>
        <Badge level={spirit.threatLevel} />
      </div>
      
      <div className={styles.details}>
        <div className={styles.detailItem}>
          <span className={styles.label}>Location:</span>
          <span className={styles.value}>{spirit.location}</span>
        </div>
        
        <div className={styles.detailItem}>
          <span className={styles.label}>Status:</span>
          <span className={`${styles.value} ${styles[spirit.status.toLowerCase()]}`}>
            {spirit.status}
          </span>
        </div>
      </div>

      {spirit.status === 'Active' && (
        <div className={styles.actions}>
          <CaptureButton spiritId={spirit.id} />
        </div>
      )}
    </Card>
  );
};

