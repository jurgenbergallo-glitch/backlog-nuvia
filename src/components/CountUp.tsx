import React, { useEffect, useState } from 'react';
import { animate, useMotionValue, useTransform } from 'motion/react';

export const CountUp = ({ to, duration = 1.5 }: { to: number; duration?: number }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(count, to, { duration });
    const unsubscribe = rounded.on("change", (latest) => setDisplay(latest));
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [to, duration, count, rounded]);

  return <>{display}</>;
};
