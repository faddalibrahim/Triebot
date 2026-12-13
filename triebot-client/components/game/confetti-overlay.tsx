"use client";

import React, { useEffect, useEffectEvent } from 'react';
import Lottie from 'lottie-react';
import confettiData from '@/public/lottie/confetti.json';

interface ConfettiOverlayProps {
  trigger: boolean;
  onComplete: () => void;
}

export const ConfettiOverlay: React.FC<ConfettiOverlayProps> = ({ trigger, onComplete }) => {
  // The parent owns the on/off state; onComplete turns it off after the burst.
  // Not a dependency: an inline onComplete from the parent would restart the timer on every render.
  const finish = useEffectEvent(onComplete);

  useEffect(() => {
    if (!trigger) return;
    const timer = setTimeout(finish, 3000); // Confetti duration
    return () => clearTimeout(timer);
  }, [trigger]);

  if (!trigger) return null;

  return (
    <div className="fixed inset-0 z-[55] pointer-events-none flex items-center justify-center">
      <Lottie 
        animationData={confettiData} 
        loop={false}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};
