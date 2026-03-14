import { useState, useRef } from 'react';

interface UseCountUpOptions {
  end: number;
  duration?: number;
  start?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}

export const useCountUp = ({
  end,
  duration = 2000,
  start = 0,
  decimals = 0,
  suffix = '',
  prefix = '',
}: UseCountUpOptions) => {
  const [count, setCount] = useState(start);
  const [isComplete, setIsComplete] = useState(false);
  const countRef = useRef(start);
  const startTimeRef = useRef<number | null>(null);

  const startCounting = () => {
    setIsComplete(false);
    countRef.current = start;
    startTimeRef.current = null;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const progress = timestamp - startTimeRef.current;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - percentage, 3);
      
      const currentValue = start + (end - start) * easeOut;
      countRef.current = currentValue;
      setCount(Number(currentValue.toFixed(decimals)));

      if (percentage < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
        setIsComplete(true);
      }
    };

    requestAnimationFrame(animate);
  };

  const formattedCount = `${prefix}${count}${suffix}`;

  return { count, formattedCount, isComplete, startCounting };
};
