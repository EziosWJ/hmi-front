import React, { useMemo } from "react";
import type { WidgetComponentProps } from "./registry";
import "./Gauge.css";

/* ── Arc geometry helpers ──────────────────────────── */

/** Convert degrees to radians */
const deg2rad = (d: number) => (d * Math.PI) / 180;

/**
 * Gauge arc spans from 225° (bottom-left) to -45° (bottom-right),
 * sweeping 270° clockwise.  In SVG screen-space:
 *   225° → lower-left, 135° → upper-left, 45° → upper-right, -45° → lower-right
 */

const ARC_START_DEG = 225;
const ARC_END_DEG = -45;
const ARC_SWEEP = 270; // ARC_START_DEG - ARC_END_DEG

/** Polar → Cartesian (SVG coordinate, center at cx/cy) */
function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = deg2rad(angleDeg);
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}

/** Return SVG arc-path `d` attribute for the gauge track */
function arcPath(cx: number, cy: number, r: number) {
  const start = polar(cx, cy, r, ARC_START_DEG);
  const end = polar(cx, cy, r, ARC_END_DEG);
  // large-arc-flag = 1 because sweep > 180°
  return `M ${start.x} ${start.y} A ${r} ${r} 0 1 1 ${end.x} ${end.y}`;
}

/* ── Component ─────────────────────────────────────── */

const Gauge: React.FC<WidgetComponentProps> = ({
  value = 0,
  unit = "",
  min = 0,
  max = 100,
}) => {
  // SVG viewBox is 200×200, center at (100, 100)
  const cx = 100;
  const cy = 100;
  const outerR = 90; // outer arc radius
  const tickR = 78; // tick outer radius
  const majorLen = 10;
  const minorLen = 5;
  const pointerLen = 60;

  const MAJOR_TICKS = 10;
  const MINOR_PER_MAJOR = 5;
  const totalTicks = MAJOR_TICKS * MINOR_PER_MAJOR;

  /* Clamp value */
  const clamped = Math.max(min, Math.min(max, value));
  const ratio = max === min ? 0 : (clamped - min) / (max - min);

  // Map ratio (0..1) to angle: 0 → ARC_START_DEG, 1 → ARC_END_DEG
  const pointerAngle = ARC_START_DEG - ratio * ARC_SWEEP;
  const pointerTip = polar(cx, cy, pointerLen, pointerAngle);

  /* Tick marks */
  const ticks = useMemo(() => {
    const result: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = [];
    for (let i = 0; i <= totalTicks; i++) {
      const angle = ARC_START_DEG - (i / totalTicks) * ARC_SWEEP;
      const isMajor = i % MINOR_PER_MAJOR === 0;
      const len = isMajor ? majorLen : minorLen;
      const inner = polar(cx, cy, tickR - len, angle);
      const outer = polar(cx, cy, tickR, angle);
      result.push({ x1: inner.x, y1: inner.y, x2: outer.x, y2: outer.y, major: isMajor });
    }
    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Major tick labels */
  const labels = useMemo(() => {
    const result: { x: number; y: number; text: string }[] = [];
    for (let i = 0; i <= MAJOR_TICKS; i++) {
      const angle = ARC_START_DEG - (i / MAJOR_TICKS) * ARC_SWEEP;
      const pos = polar(cx, cy, tickR - majorLen - 10, angle);
      const val = min + (i / MAJOR_TICKS) * (max - min);
      result.push({ x: pos.x, y: pos.y, text: String(Math.round(val)) });
    }
    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [min, max]);

  /* Pointer tail (short line opposite direction for visual balance) */
  const pointerTail = polar(cx, cy, 12, pointerAngle + 180);

  /* Format display value */
  const displayValue = clamped % 1 === 0 ? String(clamped) : clamped.toFixed(1);

  return (
    <div className="hmi-gauge">
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Glow filter for pointer */}
          <filter id="pointer-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Glow filter for arc track */}
          <filter id="arc-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Subtle radial gradient for background */}
          <radialGradient id="bg-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#131920" />
            <stop offset="100%" stopColor="#080c10" />
          </radialGradient>
        </defs>

        {/* Background circle */}
        <circle
          cx={cx}
          cy={cy}
          r={outerR + 4}
          fill="url(#bg-grad)"
          stroke="#1e2a38"
          strokeWidth="1.5"
        />

        {/* Arc track (dashed subtle) */}
        <path
          d={arcPath(cx, cy, outerR)}
          fill="none"
          stroke="#006670"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.3"
        />

        {/* Active arc (colored portion up to current value) */}
        {ratio > 0 && (() => {
          const filledEndAngle = ARC_START_DEG - ratio * ARC_SWEEP;
          const filledStart = polar(cx, cy, outerR, ARC_START_DEG);
          const filledEnd = polar(cx, cy, outerR, filledEndAngle);
          const largeArc = ratio * ARC_SWEEP > 180 ? 1 : 0;
          return (
            <path
              d={`M ${filledStart.x} ${filledStart.y} A ${outerR} ${outerR} 0 ${largeArc} 1 ${filledEnd.x} ${filledEnd.y}`}
              fill="none"
              stroke="#00e5ff"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#arc-glow)"
            />
          );
        })()}

        {/* Tick marks */}
        {ticks.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={t.major ? "#00e5ff" : "#006670"}
            strokeWidth={t.major ? 1.5 : 0.75}
            strokeLinecap="round"
          />
        ))}

        {/* Tick labels */}
        {labels.map((l, i) => (
          <text
            key={i}
            x={l.x}
            y={l.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#8b9bb0"
            fontSize="8"
            fontFamily="'JetBrains Mono', monospace"
          >
            {l.text}
          </text>
        ))}

        {/* Pointer needle */}
        <line
          x1={pointerTail.x}
          y1={pointerTail.y}
          x2={pointerTip.x}
          y2={pointerTip.y}
          stroke="#00e5ff"
          strokeWidth="2.5"
          strokeLinecap="round"
          filter="url(#pointer-glow)"
        />

        {/* Center dot */}
        <circle cx={cx} cy={cy} r="4" fill="#00e5ff" />
        <circle cx={cx} cy={cy} r="2" fill="#131920" />

        {/* Value text */}
        <text
          x={cx}
          y={cy + 28}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#e4ecf5"
          fontSize="22"
          fontFamily="'JetBrains Mono', monospace"
          fontWeight="600"
        >
          {displayValue}
        </text>

        {/* Unit text */}
        {unit && (
          <text
            x={cx}
            y={cy + 44}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#8b9bb0"
            fontSize="10"
            fontFamily="'JetBrains Mono', monospace"
          >
            {unit}
          </text>
        )}
      </svg>
    </div>
  );
};

export default Gauge;
