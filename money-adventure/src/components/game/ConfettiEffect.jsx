import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

export default function ConfettiEffect({ trigger, duration = 3000 }) {
  const firedRef = useRef(false);

  useEffect(() => {
    if (!trigger) {
      firedRef.current = false;
      return;
    }
    if (firedRef.current) return;
    firedRef.current = true;

    const end = Date.now() + duration;

    const colors = ['#4F46E5', '#06B6D4', '#FACC15', '#22C55E', '#EF4444', '#F97316', '#EC4899'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
        zIndex: 9999,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
        zIndex: 9999,
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, [trigger, duration]);

  return null;
}
