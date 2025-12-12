import React from 'react';
import { ThreatLevel } from '@/shared/config/threat-levels';
import { THREAT_LEVEL_COLORS } from '@/shared/config/threat-levels';
import styles from './Badge.module.scss';

interface BadgeProps {
  level: ThreatLevel;
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ level, children }) => {
  const color = THREAT_LEVEL_COLORS[level];

  return (
    <span
      className={styles.badge}
      style={{ backgroundColor: color }}
    >
      {children || level}
    </span>
  );
};

