import { useState, useEffect } from 'react';
import { sound } from '../utils/sound';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'b', 'a'
];

export function useKonamiCode() {
  const [isOverclocked, setIsOverclocked] = useState(false);
  const [sequence, setSequence] = useState<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const nextSequence = [...sequence, key].slice(-KONAMI_CODE.length);
      setSequence(nextSequence);

      const isMatch = nextSequence.every((val, index) => val === KONAMI_CODE[index]);
      if (isMatch) {
        setIsOverclocked(prev => {
          const nextState = !prev;
          sound.playOverclock();
          return nextState;
        });
        setSequence([]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sequence]);

  return { isOverclocked, toggleOverclock: () => setIsOverclocked(prev => !prev) };
}
