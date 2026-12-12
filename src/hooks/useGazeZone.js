// src/hooks/useGazeZone.js
import { useMemo } from 'react';
import { HERO_CONFIG } from '../components/heros/hero.config';

export const useGazeZone = (mouseX, mouseY) => {
  return useMemo(() => {
    const { threshold } = HERO_CONFIG;

    const isLeft = mouseX < -threshold;
    const isRight = mouseX > threshold;
    const isUp = mouseY < -threshold;
    const isDown = mouseY > threshold;

    // Top-Left Zone
    if (isLeft && isUp) return 'UP_LEFT';
    
    // Top-Right Zone
    if (isRight && isUp) return 'UP_RIGHT';
    
    // Left Zone
    if (isLeft) return 'LEFT';
    
    // Right Zone
    if (isRight) return 'RIGHT';

    // If not in any of those zones, look at the center
    return 'CENTER';
  }, [mouseX, mouseY]);
};