import React, { useLayoutEffect, useRef, useState } from 'react';

interface AnimatedHeightProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Smoothly animates its height whenever its content grows or shrinks
 * (for example when a form gains extra fields), instead of jumping.
 * The first measurement is applied without animation.
 */
export const AnimatedHeight: React.FC<AnimatedHeightProps> = ({ children, className = '' }) => {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;

    setHeight(inner.offsetHeight);
    if (typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      setHeight(inner.offsetHeight);
    });
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`overflow-hidden ${height === null ? '' : 'ui-auto-height'} ${className}`}
      style={height === null ? undefined : { height }}
    >
      <div ref={innerRef}>{children}</div>
    </div>
  );
};
