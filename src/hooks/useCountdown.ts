// src/hooks/useCountdown.ts

import { useEffect, useState } from 'react';

export const useCountdown = (endTime: number) => {
  const [timeLeft, setTimeLeft] = useState(endTime - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(endTime - Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / 1000 / 60) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  if (timeLeft <= 0) {
    return { isExpired: true, formatted: 'Expired' };
  }

  if (days > 0) {
    return { isExpired: false, formatted: `${days}d ${hours}h left` };
  }
  if (hours > 0) {
    return { isExpired: false, formatted: `${hours}h ${minutes}m left` };
  }
  return { isExpired: false, formatted: `${minutes}m ${seconds}s left` };
};