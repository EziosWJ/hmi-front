import type { WidgetComponentProps } from './registry';

interface TextLabelExtraProps extends WidgetComponentProps {
  label?: string;
  fontSize?: number;
  color?: string;
}

/**
 * Text label widget.
 * Displays data point name, value, and unit in industrial monospace style.
 * Format: "label: value unit"
 */
export default function TextLabel({
  label = '',
  value,
  unit = '',
  fontSize = 14,
  color = '#c8d6e5',
}: TextLabelExtraProps) {
  const valueStr = value !== undefined ? String(value) : '--';
  const display = label
    ? `${label}: ${valueStr}${unit ? ` ${unit}` : ''}`
    : `${valueStr}${unit ? ` ${unit}` : ''}`;

  return (
    <svg
      viewBox="0 0 200 40"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%' }}
    >
      {/* Background panel */}
      <rect
        x="0"
        y="0"
        width="200"
        height="40"
        rx="4"
        ry="4"
        fill="#131920"
        stroke="#1e2a38"
        strokeWidth="1"
      />

      {/* Text */}
      <text
        x="10"
        y="25"
        fill={color}
        fontSize={fontSize}
        fontFamily="'JetBrains Mono', 'Fira Code', monospace"
      >
        {display}
      </text>
    </svg>
  );
}
