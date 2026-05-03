import { useMemo } from 'react';
import type { WidgetComponentProps } from './registry';

/**
 * Liquid level tank widget.
 * Rectangular vessel with rounded corners, animated wave fill,
 * and color transitions based on fill percentage.
 */
export default function Tank({
  value = 0,
  min = 0,
  max = 100,
  unit = '%',
}: WidgetComponentProps) {
  const percent = useMemo(() => {
    if (max === min) return 0;
    return Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  }, [value, min, max]);

  // Color transitions based on fill level
  const fillColor = useMemo(() => {
    if (percent >= 90) return '#ff3d3d';      // critical - red
    if (percent >= 70) return '#ffb300';      // high - amber
    return '#00e676';                          // normal - green
  }, [percent]);

  const fillGlowColor = useMemo(() => {
    if (percent >= 90) return 'rgba(255,61,61,0.4)';
    if (percent >= 70) return 'rgba(255,179,0,0.4)';
    return 'rgba(0,230,118,0.4)';
  }, [percent]);

  // Tank geometry
  const tankX = 15;
  const tankY = 10;
  const tankW = 70;
  const tankH = 130;
  const tankR = 8;
  const fillH = (percent / 100) * tankH;
  const fillY = tankY + tankH - fillH;

  // Wave path for top surface of liquid
  const wavePath = useMemo(() => {
    const waveY = fillY;
    return `M ${tankX} ${waveY}
      Q ${tankX + tankW * 0.25} ${waveY - 4} ${tankX + tankW * 0.5} ${waveY}
      Q ${tankX + tankW * 0.75} ${waveY + 4} ${tankX + tankW} ${waveY}
      L ${tankX + tankW} ${tankY + tankH}
      L ${tankX} ${tankY + tankH} Z`;
  }, [fillY, tankX, tankY, tankW, tankH]);

  return (
    <svg
      viewBox="0 0 100 160"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%' }}
    >
      <defs>
        <clipPath id="tank-clip">
          <rect
            x={tankX}
            y={tankY}
            width={tankW}
            height={tankH}
            rx={tankR}
            ry={tankR}
          />
        </clipPath>
        <linearGradient id="tank-fill-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity="0.8" />
          <stop offset="100%" stopColor={fillColor} stopOpacity="0.5" />
        </linearGradient>
        <filter id="tank-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
        </filter>
      </defs>

      {/* Tank body outline */}
      <rect
        x={tankX}
        y={tankY}
        width={tankW}
        height={tankH}
        rx={tankR}
        ry={tankR}
        fill="#0d1117"
        stroke="#2a3a4e"
        strokeWidth="2"
      />

      {/* Fill level (clipped to tank shape) */}
      <g clipPath="url(#tank-clip)">
        {/* Glow behind fill */}
        <rect
          x={tankX}
          y={fillY}
          width={tankW}
          height={fillH}
          fill={fillGlowColor}
          filter="url(#tank-glow)"
        />

        {/* Liquid body */}
        <rect
          x={tankX}
          y={fillY + 4}
          width={tankW}
          height={Math.max(0, fillH - 4)}
          fill="url(#tank-fill-grad)"
        />

        {/* Animated wave surface */}
        {fillH > 2 && (
          <path d={wavePath} fill={fillColor} opacity="0.7">
            <animate
              attributeName="d"
              values={`${wavePath};M ${tankX} ${fillY}
                Q ${tankX + tankW * 0.25} ${fillY + 4} ${tankX + tankW * 0.5} ${fillY}
                Q ${tankX + tankW * 0.75} ${fillY - 4} ${tankX + tankW} ${fillY}
                L ${tankX + tankW} ${tankY + tankH}
                L ${tankX} ${tankY + tankH} Z;${wavePath}`}
              dur="3s"
              repeatCount="indefinite"
            />
          </path>
        )}
      </g>

      {/* Tick marks */}
      {[0, 25, 50, 75, 100].map((tick) => {
        const tickY = tankY + tankH - (tick / 100) * tankH;
        return (
          <g key={tick}>
            <line
              x1={tankX + tankW}
              y1={tickY}
              x2={tankX + tankW + 6}
              y2={tickY}
              stroke="#2a3a4e"
              strokeWidth="1"
            />
            <text
              x={tankX + tankW + 9}
              y={tickY + 3}
              fill="#4a5568"
              fontSize="7"
              fontFamily="'JetBrains Mono', 'Fira Code', monospace"
            >
              {tick}
            </text>
          </g>
        );
      })}

      {/* Percentage text overlay */}
      <text
        x={tankX + tankW / 2}
        y={tankY + tankH / 2 + 4}
        textAnchor="middle"
        fill="#e4ecf5"
        fontSize="16"
        fontWeight="600"
        fontFamily="'JetBrains Mono', 'Fira Code', monospace"
      >
        {Math.round(percent)}{unit === '%' ? '%' : ` ${unit}`}
      </text>
    </svg>
  );
}
