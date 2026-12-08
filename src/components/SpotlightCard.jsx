import React, { useCallback, useRef } from 'react';

export default function SpotlightCard({
  children,
  className = '',
  as: Component = 'div',
  style,
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={style}
      className={`glass-card spotlight-card ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
