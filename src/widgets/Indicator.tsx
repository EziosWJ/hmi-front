import type { WidgetComponentProps } from './registry';

const STATUS_COLORS: Record<number, { fill: string; glow: string; label: string }> = {
  0: { fill: '#2a2a2a', glow: 'rgba(42,42,42,0)', label: 'OFF' },
  1: { fill: '#00e676', glow: 'rgba(0,230,118,0.5)', label: 'ACTIVE' },
  2: { fill: '#ffb300', glow: 'rgba(255,179,0,0.5)', label: 'WARNING' },
  3: { fill: '#ff3d3d', glow: 'rgba(255,61,61,0.5)', label: 'ALARM' },
};

/**
 * Status indicator light widget.
 * Shows different colors based on value (0=off, 1=green, 2=amber, 3=red).
 * Concentric circles with pulsing glow when active.
 */
export default function Indicator({ value = 0 }: WidgetComponentProps) {
  const status = STATUS_COLORS[value] ?? STATUS_COLORS[0];
  const isActive = value > 0;

  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%' }}
    >
      <defs>
        <radialGradient id="lamp-grad" cx="50%" cy="35%" r="50%">
          <stop offset="0%" stopColor={status.fill} stopOpacity={isActive ? 1 : 0.4} />
          <stop offset="100%" stopColor={status.fill} stopOpacity={isActive ? 0.6 : 0.15} />
        </radialGradient>
        <filter id="lamp-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer ring (housing) */}
      <circle
        cx="50"
        cy="45"
        r="30"
        fill="#0d1117"
        stroke="#1e2a38"
        strokeWidth="3"
      />

      {/* Middle ring (bezel) */}
      <circle
        cx="50"
        cy="45"
        r="24"
        fill="#131920"
        stroke="#2a3a4e"
        strokeWidth="1.5"
      />

      {/* Glow layer (pulsing) */}
      {isActive && (
        <circle
          cx="50"
          cy="45"
          r="20"
          fill={status.glow}
          filter="url(#lamp-glow)"
          style={{ pointerEvents: 'none' }}
        >
          <animate
            attributeName="opacity"
            values="1;0.4;1"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      )}

      {/* Inner lamp */}
      <circle
        cx="50"
        cy="45"
        r="18"
        fill="url(#lamp-grad)"
        stroke={status.fill}
        strokeWidth="1"
        strokeOpacity={isActive ? 0.6 : 0.2}
      />

      {/* Specular highlight */}
      <ellipse
        cx="44"
        cy="38"
        rx="8"
        ry="5"
        fill="white"
        opacity={isActive ? 0.15 : 0.05}
        style={{ pointerEvents: 'none' }}
      />

      {/* Status label */}
      <text
        x="50"
        y="88"
        textAnchor="middle"
        fill={isActive ? status.fill : '#4a5568'}
        fontSize="9"
        fontFamily="'JetBrains Mono', 'Fira Code', monospace"
        letterSpacing="1"
      >
        {status.label}
      </text>
    </svg>
  );
}
