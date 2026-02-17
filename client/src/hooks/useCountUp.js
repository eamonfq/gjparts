import { useState, useEffect } from 'react';

export default function useCountUp(end, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (end == null || end === 0) { setValue(0); return; }
    let start = 0;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      const current = Math.round(start + (end - start) * eased);
      setValue(current);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [end, duration]);

  return value;
}
