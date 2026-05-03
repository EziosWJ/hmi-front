import { useState, useCallback } from 'react';
import type { WidgetComponentProps } from './registry';

/**
 * Industrial push button widget.
 * Rounded rectangle with inner circle, toggles between normal and pressed states.
 * Outputs value 0 (released) or 1 (pressed) when bound to a data point.
 */
export default function Button({ value }: WidgetComponentProps) {
  const [pressed, setPressed] = useState(value === 1);

  const handleClick = useCallback(() => {
    setPressed((p) => !p);
  }, []);

  const bgColor = pressed ? '#0d1f2d' : '#131920';
  const borderColor = pressed ? '#00e5ff' : '#1e2a38';
  const circleColor = pressed ? '#00e5ff' : '#1a2230';
  const circleStroke = pressed ? '#00e5ff' : '#2a3a4e';
  const glowOpacity = pressed ? 0.6 : 0;

  return (
    <svg
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      onClick={handleClick}
      style={{ width: '100%', height: '100%', cursor: 'pointer' }}
      role="button"
      aria-pressed={pressed}
    >
      <defs>
        <filter id="btn-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="btn-grad" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor={pressed ? '#1a3a4a' : '#1a2230'} />
          <stop offset="100%" stopColor={bgColor} />
        </radialGradient>
      </defs>

      {/* Outer rounded rectangle (housing) */}
      <rect
        x="10"
        y="10"
        width="100"
        height="100"
        rx="16"
        ry="16"
        fill="url(#btn-grad)"
        stroke={borderColor}
        strokeWidth="2"
      />

      {/* Inner circle (button face) */}
      <circle
        cx="60"
        cy="60"
        r="32"
        fill={circleColor}
        stroke={circleStroke}
        strokeWidth="2"
      />

      {/* Glow overlay when pressed */}
      <circle
        cx="60"
        cy="60"
        r="32"
        fill="#00e5ff"
        opacity={glowOpacity}
        filter="url(#btn-glow)"
        style={{ pointerEvents: 'none' }}
      />

      {/* Center dot */}
      <circle
        cx="60"
        cy="60"
        r="4"
        fill={pressed ? '#00e5ff' : '#4a5568'}
      />

      {/* Label */}
      <text
        x="60"
        y="105"
        textAnchor="middle"
        fill="#8b9bb0"
        fontSize="9"
        fontFamily="'JetBrains Mono', 'Fira Code', monospace"
      >
        {pressed ? 'ON' : 'OFF'}
      </text>
    </svg>
  );
}
