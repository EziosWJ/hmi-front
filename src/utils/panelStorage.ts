import { Graph } from '@antv/x6';
import type { PanelData, WidgetLayout, DataPoint } from '../types/panel';

const STORAGE_KEY = 'hmi-panel-data';
const PANEL_VERSION = '1.0.0';

/**
 * Extract PanelData from the current x6 Graph.
 */
export function extractPanelData(graph: Graph): PanelData {
  const nodes = graph.getNodes();
  const widgets: WidgetLayout[] = [];
  const dataPointMap = new Map<string, DataPoint>();

  for (const node of nodes) {
    const data = (node.getData() ?? {}) as Record<string, unknown>;
    const pos = node.getPosition();
    const size = node.getSize();
    const widgetType = (data.widgetType as string) ?? '';
    const dataPointId = (data.dataPointId as string) ?? '';

    // Collect widget-specific props (exclude widgetType and dataPointId)
    const props: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      if (key !== 'widgetType' && key !== 'dataPointId') {
        props[key] = value;
      }
    }

    widgets.push({
      id: node.id,
      type: widgetType,
      x: Math.round(pos.x),
      y: Math.round(pos.y),
      width: Math.round(size.width),
      height: Math.round(size.height),
      dataPointId,
      props,
    });

    // Collect unique data points
    if (dataPointId && !dataPointMap.has(dataPointId)) {
      dataPointMap.set(dataPointId, {
        id: dataPointId,
        name: dataPointId,
        value: (data.value as number) ?? 0,
        unit: (data.unit as string) ?? '',
        min: (data.min as number) ?? 0,
        max: (data.max as number) ?? 100,
        customJson: {},
      });
    }
  }

  return {
    version: PANEL_VERSION,
    canvas: { width: 1920, height: 1080, background: '#0a0e14' },
    widgets,
    dataPoints: Array.from(dataPointMap.values()),
  };
}

/**
 * Save panel: serialize to JSON, download as file, and backup to localStorage.
 */
export function savePanel(graph: Graph): PanelData {
  const panelData = extractPanelData(graph);
  const json = JSON.stringify(panelData, null, 2);

  writePanelToStorage(panelData);

  // Download as file
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `hmi-panel-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);

  return panelData;
}

/**
 * Persist panel to localStorage without triggering a file download.
 */
export function savePanelToStorage(graph: Graph): PanelData {
  const panelData = extractPanelData(graph);
  writePanelToStorage(panelData);
  return panelData;
}

function writePanelToStorage(panelData: PanelData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(panelData, null, 2));
  } catch {
    // localStorage may be full or unavailable
  }
}

/**
 * Load panel data from a File object.
 */
export function loadPanelFromFile(file: File): Promise<PanelData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string) as PanelData;
        resolve(data);
      } catch (e) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

/**
 * Load panel data from localStorage.
 */
export function loadPanelFromStorage(): PanelData | null {
  try {
    const json = localStorage.getItem(STORAGE_KEY);
    if (!json) return null;
    return JSON.parse(json) as PanelData;
  } catch {
    return null;
  }
}

/**
 * Apply loaded PanelData to the graph: clear existing nodes and recreate from data.
 */
export function applyPanelToGraph(graph: Graph, panelData: PanelData): void {
  // Clear all existing cells
  graph.clearCells();

  // Recreate each widget node
  for (const widget of panelData.widgets) {
    const nodeData: Record<string, unknown> = {
      widgetType: widget.type,
      dataPointId: widget.dataPointId,
      ...widget.props,
    };

    graph.addNode({
      id: widget.id,
      shape: widget.type,
      x: widget.x,
      y: widget.y,
      width: widget.width,
      height: widget.height,
      data: nodeData,
    });
  }
}
