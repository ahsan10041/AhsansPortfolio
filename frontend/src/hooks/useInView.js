import { useEffect, useRef, useState } from 'react';

// `seen` flips once the element first enters the viewport; `visible` tracks it continuously,
// which lets looping animations pause while they are off screen.
export default function useInView({ threshold = 0.2, rootMargin = '0px 0px -8% 0px' } = {}) {
  const ref = useRef(null);
  const [state, setState] = useState({ seen: false, visible: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setState((prev) => ({
          seen: prev.seen || entry.isIntersecting,
          visible: entry.isIntersecting
        }));
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, state];
}
