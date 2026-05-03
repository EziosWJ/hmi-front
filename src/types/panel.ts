export interface DataPoint {
  id: string;
  name: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  customJson: Record<string, unknown>;
}

export interface WidgetLayout {
  id: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  dataPointId: string;
  props: Record<string, unknown>;
}

export interface PanelData {
  version: string;
  canvas: { width: number; height: number; background: string };
  widgets: WidgetLayout[];
  dataPoints: DataPoint[];
}
