"use client";

import { useEffect, useMemo, useState } from "react";

export function useCountdown(initialMinutes: number) {
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((value) => Math.max(0, value - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return useMemo(() => {
    const hours = Math.floor(secondsLeft / 3600);
    const minutes = Math.floor((secondsLeft % 3600) / 60);
    const seconds = secondsLeft % 60;
    return {
      label: `${hours}h ${minutes}m ${seconds}s`,
      urgent: secondsLeft < 60 * 60
    };
  }, [secondsLeft]);
}
