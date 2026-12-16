'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import './PixelTransition.css';

export default function PixelTransition({
  firstContent,
  secondContent,
  gridSize = 10,
  pixelColor = '#D59E43',
  holdDuration = 3.2,
  transitionDuration = 0.5,
  aspectRatio = '115%',
  onActiveChange,
  className = '',
  style,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const gridRef = useRef(null);
  const activeRef = useRef(0);
  const onActiveChangeRef = useRef(onActiveChange);
  onActiveChangeRef.current = onActiveChange;

  const size = Math.max(4, Math.min(20, Math.round(gridSize)));
  const cells = useMemo(() => Array.from({ length: size * size }, (_, i) => i), [size]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

    const cellNodes = grid.querySelectorAll('.pixel-transition__cell');
    if (!cellNodes.length) return undefined;

    let cancelled = false;
    let loopTimer = null;
    let tl = null;

    const runStep = () => {
      if (cancelled) return;
      const nextIndex = activeRef.current === 0 ? 1 : 0;

      tl = gsap.timeline({
        onComplete: () => {
          if (!cancelled) {
            loopTimer = gsap.delayedCall(holdDuration, runStep);
          }
        },
      });

      tl.to(cellNodes, {
        scale: 1.04,
        opacity: 1,
        duration: transitionDuration * 0.45,
        ease: 'power2.out',
        stagger: {
          each: 0.0045,
          from: 'random',
        },
      })
        .add(() => {
          if (cancelled) return;
          activeRef.current = nextIndex;
          setActiveIndex(nextIndex);
          onActiveChangeRef.current?.(nextIndex === 1);
        })
        .to(cellNodes, {
          scale: 0,
          opacity: 0,
          duration: transitionDuration * 0.55,
          ease: 'power2.in',
          stagger: {
            each: 0.0045,
            from: 'random',
          },
        });
    };

    loopTimer = gsap.delayedCall(holdDuration, runStep);

    return () => {
      cancelled = true;
      loopTimer?.kill();
      tl?.kill();
    };
  }, [holdDuration, transitionDuration, size]);

  const ratio = String(aspectRatio).trim();
  const padded = ratio.endsWith('%');

  return (
    <div
      className={`pixel-transition${className ? ` ${className}` : ''}`}
      style={padded ? style : { aspectRatio: ratio, ...style }}
    >
      {padded && <div className="pixel-transition__sizer" style={{ paddingTop: ratio }} />}

      <div
        className={`pixel-transition__layer${activeIndex === 0 ? ' pixel-transition__layer--active' : ''}`}
        aria-hidden={activeIndex !== 0}
      >
        {firstContent}
      </div>

      <div
        className={`pixel-transition__layer${activeIndex === 1 ? ' pixel-transition__layer--active' : ''}`}
        aria-hidden={activeIndex !== 1}
      >
        {secondContent}
      </div>

      <div
        ref={gridRef}
        className="pixel-transition__grid"
        style={{
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${size}, minmax(0, 1fr))`,
        }}
        aria-hidden="true"
      >
        {cells.map((cell) => (
          <span
            key={cell}
            className="pixel-transition__cell"
            style={{ backgroundColor: pixelColor }}
          />
        ))}
      </div>
    </div>
  );
}
