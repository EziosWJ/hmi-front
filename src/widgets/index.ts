export { registerWidget, getWidget, getAllWidgets } from "./registry";
export type { WidgetComponentProps, WidgetRegistration } from "./registry";

import { createElement } from "react";
import { register } from "@antv/x6-react-shape";
import { registerWidget, getAllWidgets } from "./registry";
import type { WidgetComponentProps } from "./registry";
import Gauge from "./Gauge";
import Button from "./Button";
import Indicator from "./Indicator";
import TextLabel from "./TextLabel";
import Tank from "./Tank";

let widgetsInitialized = false;
let widgetsRegistered = false;

/**
 * Register all built-in widgets into the registry.
 * Call once at application startup (e.g. in main.tsx or App.tsx).
 */
export function initWidgets() {
  if (widgetsInitialized) return;
  widgetsInitialized = true;

  registerWidget({
    type: "gauge",
    name: "Gauge",
    component: Gauge,
    defaultProps: {
      value: 0,
      unit: "",
      min: 0,
      max: 100,
    },
    defaultWidth: 160,
    defaultHeight: 160,
  });

  registerWidget({
    type: "button",
    name: "Button",
    component: Button,
    defaultProps: {
      value: 0,
    },
    defaultWidth: 100,
    defaultHeight: 100,
  });

  registerWidget({
    type: "indicator",
    name: "Indicator",
    component: Indicator,
    defaultProps: {
      value: 0,
    },
    defaultWidth: 80,
    defaultHeight: 80,
  });

  registerWidget({
    type: "text-label",
    name: "Text Label",
    component: TextLabel,
    defaultProps: {
      label: "",
      value: 0,
      unit: "",
    },
    defaultWidth: 200,
    defaultHeight: 40,
  });

  registerWidget({
    type: "tank",
    name: "Tank",
    component: Tank,
    defaultProps: {
      value: 50,
      min: 0,
      max: 100,
      unit: "%",
    },
    defaultWidth: 100,
    defaultHeight: 160,
  });
}

/**
 * Register all widgets as x6 React shapes.
 * Call once after initWidgets() — typically at module load time.
 * Shared by both Editor and Runtime pages.
 */
export function registerAllWidgets() {
  initWidgets();
  if (widgetsRegistered) return;
  widgetsRegistered = true;

  const widgets = getAllWidgets();
  for (const w of widgets) {
    const WidgetComp = w.component;
    register({
      shape: w.type,
      component: ({ node }: { node: { getData: () => Record<string, unknown> | undefined } }) => {
        const data = node.getData() ?? {};
        return createElement(WidgetComp, data as WidgetComponentProps);
      },
      effect: ["data"],
    });
  }
}
