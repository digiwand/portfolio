import { useCallback, useRef, type MouseEvent } from 'react';

/**
 * Glass circle with two orbit rings and three iridescent dots behind the About photo.
 * Dots drift toward the pointer and grow with it; all motion stops under reduced motion.
 */
function Portrait() {
  const figureRef = useRef<HTMLElement>(null);
  const frame = useRef(0);

  const setPointer = useCallback((x: number, y: number) => {
    const figure = figureRef.current;
    if (!figure) return;
    figure.style.setProperty('--mx', x.toFixed(2));
    figure.style.setProperty('--my', y.toFixed(2));
  }, []);

  const onMouseMove = useCallback((event: MouseEvent<HTMLElement>) => {
    if (frame.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const { clientX, clientY } = event;
    frame.current = window.requestAnimationFrame(() => {
      frame.current = 0;
      const clamp = (value: number) => Math.max(-1, Math.min(1, value));
      setPointer(
        clamp(((clientX - rect.left) / rect.width) * 2 - 1),
        clamp(((clientY - rect.top) / rect.height) * 2 - 1),
      );
    });
  }, [setPointer]);

  const onMouseLeave = useCallback(() => setPointer(0, 0), [setPointer]);

  return (
    <figure ref={figureRef} className="portrait" onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
      <svg className="portrait-layer" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id="portrait-glow">
            <stop offset="0" stopColor="#FFDCFF" stopOpacity=".9" />
            <stop offset="1" stopColor="#FFDCFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="88" r="46" fill="url(#portrait-glow)" />
      </svg>
      <div className="portrait-glass glass" aria-hidden="true" />
      <div className="portrait-glass portrait-sheen" aria-hidden="true" />
      <svg className="portrait-layer" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <linearGradient id="portrait-iris-teal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9BF3FB" />
            <stop offset=".45" stopColor="#E4D4FF" />
            <stop offset=".75" stopColor="#FFDCFF" />
            <stop offset="1" stopColor="#FBE9B1" />
          </linearGradient>
          <linearGradient id="portrait-iris-pink" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFDCFF" />
            <stop offset=".4" stopColor="#FBE9B1" />
            <stop offset=".7" stopColor="#9BF3FB" />
            <stop offset="1" stopColor="#C9B8FF" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="92" r="70" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".5" />
        <circle
          cx="100"
          cy="92"
          r="84"
          fill="none"
          stroke="currentColor"
          strokeOpacity=".2"
          strokeWidth=".4"
          strokeDasharray="1 3"
        />
        <g className="orbit-follow orbit-follow-1">
          <g className="orbit-spin-1">
            <circle className="orbit-dot orbit-dot-1" cx="156" cy="92" r="3.4" fill="#FFFAF0" />
          </g>
        </g>
        <g className="orbit-follow orbit-follow-2">
          <g className="orbit-spin-2">
            <circle className="orbit-dot orbit-dot-2" cx="100" cy="8" r="2.2" fill="url(#portrait-iris-teal)" />
          </g>
        </g>
        <g className="orbit-follow orbit-follow-3">
          <g className="orbit-spin-3">
            <circle className="orbit-dot orbit-dot-3" cx="30" cy="92" r="1.6" fill="url(#portrait-iris-pink)" />
          </g>
        </g>
      </svg>
      <img src="/images/portrait.webp" alt="Ariella Vu" width={457} height={412} />
    </figure>
  );
}

export default Portrait;
