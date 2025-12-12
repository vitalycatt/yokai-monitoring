'use client';

import React, { useState } from 'react';
import { Button } from '@/shared/ui/Button/Button';
import { Notification } from '@/shared/ui/Notification/Notification';
import { useCaptureSpirit } from '../api/use-capture-spirit';

interface CaptureButtonProps {
  spiritId: string;
  disabled?: boolean;
}

export const CaptureButton: React.FC<CaptureButtonProps> = ({
  spiritId,
  disabled = false,
}) => {
  const captureMutation = useCaptureSpirit();
  const [notification, setNotification] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const handleCapture = async () => {
    try {
      await captureMutation.mutateAsync({ spiritId });
      setNotification({
        message: 'Spirit captured successfully!',
        type: 'success',
      });
    } catch (error) {
      setNotification({
        message: error instanceof Error ? error.message : 'Failed to capture spirit',
        type: 'error',
      });
    }
  };

  return (
    <>
      <Button
        onClick={handleCapture}
        disabled={disabled || captureMutation.isPending}
        variant="primary"
      >
        {captureMutation.isPending ? 'Capturing...' : 'Capture'}
      </Button>
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </>
  );
};

