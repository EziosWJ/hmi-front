import type React from "react";

export interface WidgetComponentProps {
  dataPointId?: string;
  value?: number;
  unit?: string;
  min?: number;
  max?: number;
  [key: string]: unknown;
}

export interface WidgetRegistration {
  type: string;
  name: string;
  component: React.ComponentType<WidgetComponentProps>;
  defaultProps: Record<string, unknown>;
  defaultWidth: number;
  defaultHeight: number;
}

const registry = new Map<string, WidgetRegistration>();

export function registerWidget(reg: WidgetRegistration) {
  registry.set(reg.type, reg);
}

export function getWidget(type: string): WidgetRegistration | undefined {
  return registry.get(type);
}

export function getAllWidgets(): WidgetRegistration[] {
  return Array.from(registry.values());
}
