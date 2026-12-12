// src/hooks/useMousePosition.js
import { useState, useEffect } from 'react';

export const useMousePosition = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize X: -1 (left) to 1 (right)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      // Normalize Y: -1 (top) to 1 (bottom)
      const y = (e.clientY / window.innerHeight) * 2 - 1;

      setPosition({ x, y });
    };

    // Check if the device has a mouse (pointer: fine) to save resources on mobile
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (!isTouchDevice) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return position;
};