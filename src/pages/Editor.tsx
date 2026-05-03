import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Graph, Node } from '@antv/x6';
import { getWidget, registerAllWidgets } from '../widgets';
import { savePanel, savePanelToStorage, loadPanelFromFile, applyPanelToGraph } from '../utils/panelStorage';
import './Editor.css';

// Register all widgets as x6 React shapes on module load
registerAllWidgets();

/* ============================================
   SVG Icon Components
   ============================================ */

const IconGauge = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v2" />
    <path d="M18 12h-2" />
    <path d="M12 18v-2" />
    <path d="M6 12h2" />
    <path d="M12 12l3-6" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const IconButton = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="6" width="16" height="12" rx="3" />
    <circle cx="12" cy="12" r="3" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconIndicator = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" fill="currentColor" opacity="0.3" />
    <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
  </svg>
);

const IconText = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 7V4h12v3" />
    <path d="M12 4v16" />
    <path d="M9 20h6" />
  </svg>
);

const IconTank = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M5 15h14" />
    <path d="M5 9h14" opacity="0.4" />
    <rect x="8" y="15" width="8" height="4" rx="1" fill="currentColor" opacity="0.2" stroke="none" />
  </svg>
);

/* --- Toolbar icons --- */
const IconSave = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
    <path d="M17 21v-8H7v8" />
    <path d="M7 3v5h8" />
  </svg>
);

const IconUndo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 10h10a5 5 0 015 5v0a5 5 0 01-5 5H8" />
    <path d="M7 14L3 10l4-4" />
  </svg>
);

const IconRedo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10H11a5 5 0 00-5 5v0a5 5 0 005 5h5" />
    <path d="M17 14l4-4-4-4" />
  </svg>
);

const IconZoomIn = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.35-4.35" />
    <path d="M11 8v6" />
    <path d="M8 11h6" />
  </svg>
);

const IconZoomOut = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.35-4.35" />
    <path d="M8 11h6" />
  </svg>
);

const IconFitView = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h6v6" />
    <path d="M9 21H3v-6" />
    <path d="M21 3l-7 7" />
    <path d="M3 21l7-7" />
  </svg>
);

const IconGrid = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="1" />
    <path d="M3 9h18" />
    <path d="M3 15h18" />
    <path d="M9 3v18" />
    <path d="M15 3v18" />
  </svg>
);

const IconPlay = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5,3 19,12 5,21" fill="currentColor" opacity="0.3" stroke="none" />
    <polygon points="5,3 19,12 5,21" />
  </svg>
);


const IconSettings = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
  </svg>
);


/* ============================================
   HMI Logo SVG
   ============================================ */
const HmiLogo = () => (
  <svg viewBox="0 0 28 28" fill="none">
    <rect x="2" y="2" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
    <rect x="6" y="6" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10 10v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M18 10v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M10 14h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="14" cy="14" r="1.5" fill="currentColor" />
  </svg>
);


/* ============================================
   Types
   ============================================ */
interface WidgetDef {
  id: string;
  name: string;
  desc: string;
  icon: React.ReactNode;
  category: string;
}

interface EditorState {
  zoom: number;         // percentage (e.g. 100 = 100%), synced from graph
  saved: boolean;
  gridVisible: boolean;
  selectedWidget: string | null;
}


/* ============================================
   Widget Definitions
   ============================================ */
const WIDGETS: WidgetDef[] = [
  { id: 'gauge',      name: 'Gauge',       desc: 'Analog dial',      icon: <IconGauge />,      category: 'Display' },
  { id: 'indicator',  name: 'Indicator',   desc: 'Status lamp',      icon: <IconIndicator />,   category: 'Display' },
  { id: 'text-label', name: 'Text Label',  desc: 'Data text',        icon: <IconText />,        category: 'Display' },
  { id: 'button',     name: 'Push Button', desc: 'Toggle switch',    icon: <IconButton />,      category: 'Control' },
  { id: 'tank',       name: 'Tank',        desc: 'Level vessel',     icon: <IconTank />,        category: 'Process' },
];


/* ============================================
   Helper: group widgets by category
   ============================================ */
function groupByCategory(widgets: WidgetDef[]): Map<string, WidgetDef[]> {
  const map = new Map<string, WidgetDef[]>();
  for (const w of widgets) {
    const arr = map.get(w.category) ?? [];
    arr.push(w);
    map.set(w.category, arr);
  }
  return map;
}


/* ============================================
   Helper: get widget-specific editable props
   ============================================ */
interface WidgetPropField {
  key: string;
  label: string;
  type: 'text' | 'number';
  value: unknown;
}

const WIDGET_PROP_DEFS: Record<string, { key: string; label: string; type: 'text' | 'number' }[]> = {
  gauge: [
    { key: 'min', label: 'Min', type: 'number' },
    { key: 'max', label: 'Max', type: 'number' },
    { key: 'unit', label: 'Unit', type: 'text' },
  ],
  'text-label': [
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'unit', label: 'Unit', type: 'text' },
  ],
  tank: [
    { key: 'min', label: 'Min', type: 'number' },
    { key: 'max', label: 'Max', type: 'number' },
    { key: 'unit', label: 'Unit', type: 'text' },
  ],
};

function getWidgetSpecificProps(widgetType: string, data: Record<string, unknown>): WidgetPropField[] {
  const defs = WIDGET_PROP_DEFS[widgetType] ?? [];
  return defs.map((d) => ({
    ...d,
    value: data[d.key],
  }));
}

/* ============================================
   Editor Component
   ============================================ */
export default function Editor() {
  const navigate = useNavigate();

  const [state, setState] = useState<EditorState>({
    zoom: 100,
    saved: false,
    gridVisible: true,
    selectedWidget: null,
  });

  /* --- Selected node state for properties panel --- */
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [, setPropertiesRevision] = useState(0);
  const refreshPropertiesPanel = useCallback(() => {
    setPropertiesRevision((revision) => revision + 1);
  }, []);

  /* --- x6 Graph refs --- */
  const graphContainerRef = useRef<HTMLDivElement>(null);
  const graphRef = useRef<Graph | null>(null);

  /* --- Sync zoom state from graph --- */
  const syncZoomFromGraph = useCallback(() => {
    const g = graphRef.current;
    if (!g) return;
    const zoomPct = Math.round(g.zoom() * 100);
    setState(s => (s.zoom === zoomPct ? s : { ...s, zoom: zoomPct }));
  }, []);

  /* --- Create x6 Graph on mount --- */
  useEffect(() => {
    const container = graphContainerRef.current;
    if (!container) return;

    const graph = new Graph({
      container,
      autoResize: container,
      background: false,
      grid: false,
      scaling: { min: 0.25, max: 4 },
      mousewheel: {
        enabled: true,
        zoomAtMousePosition: true,
        minScale: 0.25,
        maxScale: 4,
      },
      panning: {
        enabled: true,
        eventTypes: ['mouseWheelDown'],
      },
      embedding: { enabled: false },
      connecting: { snap: false },
      translating: { restrict: false },
    });

    graphRef.current = graph;

    // Sync zoom state on every scale change
    graph.on('scale', syncZoomFromGraph);
    // Also sync on mouse wheel (which triggers scale)
    graph.on('blank:mousewheel', syncZoomFromGraph);

    // Initial zoom sync
    syncZoomFromGraph();

    return () => {
      graph.off('scale', syncZoomFromGraph);
      graph.off('blank:mousewheel', syncZoomFromGraph);
      graph.dispose();
      graphRef.current = null;
    };
  }, [syncZoomFromGraph]);

  /* --- Listen for node:click and blank:click to track selection --- */
  useEffect(() => {
    const g = graphRef.current;
    if (!g) return;

    const onNodeClick = ({ node }: { node: Node }) => {
      setSelectedNodeId(node.id);
    };

    const onBlankClick = () => {
      setSelectedNodeId(null);
    };

    const onNodeRemoved = ({ node }: { node: Node }) => {
      setSelectedNodeId((prev) => (prev === node.id ? null : prev));
    };

    g.on('node:click', onNodeClick);
    g.on('blank:click', onBlankClick);
    g.on('node:removed', onNodeRemoved);

    return () => {
      g.off('node:click', onNodeClick);
      g.off('blank:click', onBlankClick);
      g.off('node:removed', onNodeRemoved);
    };
  }, []);

  /* --- Zoom controls (driven by x6 graph) --- */
  const adjustZoom = useCallback((delta: number) => {
    const g = graphRef.current;
    if (!g) return;
    g.zoom(delta / 100); // delta is in percentage points, convert to ratio
    syncZoomFromGraph();
  }, [syncZoomFromGraph]);

  const fitToView = useCallback(() => {
    const g = graphRef.current;
    if (!g) return;
    g.zoomToFit({ padding: 40, maxScale: 4 });
    syncZoomFromGraph();
  }, [syncZoomFromGraph]);

  const resetZoom = useCallback(() => {
    const g = graphRef.current;
    if (!g) return;
    g.zoom(1.0, { absolute: true });
    syncZoomFromGraph();
  }, [syncZoomFromGraph]);

  const toggleGrid = useCallback(() => {
    setState(s => ({ ...s, gridVisible: !s.gridVisible }));
  }, []);

  const handleSave = useCallback(() => {
    const g = graphRef.current;
    if (!g) return;
    savePanel(g);
    setState(s => ({ ...s, saved: true }));
    setTimeout(() => {
      setState(s => ({ ...s, saved: false }));
    }, 2000);
  }, []);

  const handleRun = useCallback(() => {
    const g = graphRef.current;
    if (g) {
      savePanelToStorage(g);
    }
    navigate('/runtime');
  }, [navigate]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLoad = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const g = graphRef.current;
    if (!g) return;
    try {
      const panelData = await loadPanelFromFile(file);
      applyPanelToGraph(g, panelData);
    } catch (err) {
      console.error('Failed to load panel:', err);
    }
    // Reset input so same file can be loaded again
    e.target.value = '';
  }, []);

  const handleWidgetClick = useCallback((id: string) => {
    setState(s => ({
      ...s,
      selectedWidget: s.selectedWidget === id ? null : id,
    }));
  }, []);

  /* --- Drag & Drop state --- */
  const [hasNodes, setHasNodes] = useState(false);

  /* --- Track node count to show/hide empty state --- */
  useEffect(() => {
    const g = graphRef.current;
    if (!g) return;
    const updateNodeCount = () => {
      setHasNodes(g.getNodes().length > 0);
    };
    g.on('node:added', updateNodeCount);
    g.on('node:removed', updateNodeCount);
    // Initial check
    updateNodeCount();
    return () => {
      g.off('node:added', updateNodeCount);
      g.off('node:removed', updateNodeCount);
    };
  }, []);

  /* --- Add a widget node to the canvas at given local coordinates --- */
  const addWidgetToCanvas = useCallback((widgetType: string, x: number, y: number) => {
    const g = graphRef.current;
    const reg = getWidget(widgetType);
    if (!g || !reg) return;

    g.addNode({
      shape: reg.type,
      x: x - reg.defaultWidth / 2,
      y: y - reg.defaultHeight / 2,
      width: reg.defaultWidth,
      height: reg.defaultHeight,
      data: { widgetType: reg.type, ...reg.defaultProps },
    });
  }, []);

  /* --- Drag start: store widget type in dataTransfer --- */
  const handleDragStart = useCallback((e: React.DragEvent, widgetType: string) => {
    e.dataTransfer.setData('application/hmi-widget', widgetType);
    e.dataTransfer.effectAllowed = 'copy';
  }, []);

  /* --- Drag over: allow drop on canvas --- */
  /* --- Drop: create node at drop position (native listener for capture phase) --- */
  const addWidgetToCanvasRef = useRef(addWidgetToCanvas);
  addWidgetToCanvasRef.current = addWidgetToCanvas;

  useEffect(() => {
    const container = graphContainerRef.current;
    if (!container) return;

    const handleDragOverNative = (e: DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    };

    const handleDropNative = (e: DragEvent) => {
      e.preventDefault();
      const widgetType = e.dataTransfer?.getData('application/hmi-widget');
      if (!widgetType) return;

      const g = graphRef.current;
      if (!g) return;

      const localPoint = g.clientToLocal(e.clientX, e.clientY);
      addWidgetToCanvasRef.current(widgetType, localPoint.x, localPoint.y);
    };

    // Use capture phase to intercept before x6 SVG
    container.addEventListener('dragover', handleDragOverNative, true);
    container.addEventListener('drop', handleDropNative, true);

    return () => {
      container.removeEventListener('dragover', handleDragOverNative, true);
      container.removeEventListener('drop', handleDropNative, true);
    };
  }, []);

  /* --- Double-click: add widget at center of visible area --- */
  const handleDoubleClick = useCallback((widgetType: string) => {
    const g = graphRef.current;
    if (!g) return;

    const container = graphContainerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const localPoint = g.clientToLocal(centerX, centerY);
    addWidgetToCanvas(widgetType, localPoint.x, localPoint.y);
  }, [addWidgetToCanvas]);

  const grouped = groupByCategory(WIDGETS);

  return (
    <div className="editor no-select">

      {/* ---- TOOLBAR ---- */}
      <header className="editor-toolbar">
        {/* Logo */}
        <div className="toolbar-logo">
          <div className="toolbar-logo-icon" style={{ color: 'var(--hmi-cyan)' }}>
            <HmiLogo />
          </div>
          <div className="toolbar-title">
            <span>HMI</span> Editor
          </div>
        </div>

        {/* Spacer */}
        <div className="toolbar-spacer" />

        {/* Undo / Redo */}
        <div className="toolbar-group">
          <button className="toolbar-btn" title="Undo (Ctrl+Z)">
            <IconUndo />
          </button>
          <button className="toolbar-btn" title="Redo (Ctrl+Y)">
            <IconRedo />
          </button>
        </div>

        {/* Grid toggle */}
        <div className="toolbar-group">
          <button
            className={`toolbar-btn ${state.gridVisible ? 'toolbar-btn--active' : ''}`}
            onClick={toggleGrid}
            title="Toggle grid"
          >
            <IconGrid />
          </button>
        </div>

        {/* Zoom controls */}
        <div className="toolbar-group">
          <div className="toolbar-zoom">
            <button
              className="toolbar-btn"
              onClick={() => adjustZoom(-10)}
              title="Zoom out"
            >
              <IconZoomOut />
            </button>
            <span className="toolbar-zoom-label">{state.zoom}%</span>
            <button
              className="toolbar-btn"
              onClick={() => adjustZoom(10)}
              title="Zoom in"
            >
              <IconZoomIn />
            </button>
            <button
              className="toolbar-btn"
              onClick={fitToView}
              title="Fit to view"
            >
              <IconFitView />
            </button>
            <button
              className="toolbar-btn"
              onClick={resetZoom}
              title="Reset zoom to 100%"
              style={{ fontSize: 10, fontFamily: 'var(--font-data)', width: 'auto', padding: '0 6px' }}
            >
              1:1
            </button>
          </div>
        </div>

        {/* Save / Load */}
        <div className="toolbar-group" style={{ borderLeft: 'none', marginLeft: 0, paddingLeft: 4 }}>
          <button
            className={`toolbar-btn-text ${state.saved ? 'toolbar-btn-text--saved' : ''}`}
            onClick={handleSave}
            title="Save project (Ctrl+S)"
          >
            <IconSave />
            {state.saved ? 'Saved' : 'Save'}
          </button>
          <button
            className="toolbar-btn-text"
            onClick={() => fileInputRef.current?.click()}
            title="Load project from JSON"
          >
            Load
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleLoad}
            style={{ display: 'none' }}
          />
        </div>

        {/* Go to Runtime */}
        <div className="toolbar-group" style={{ borderLeft: 'none', marginLeft: 0, paddingLeft: 4 }}>
          <button
            className="toolbar-btn-text toolbar-btn-text--runtime"
            onClick={handleRun}
            title="Switch to runtime mode"
          >
            <IconPlay />
            Runtime
          </button>
        </div>

        {/* Status */}
        <div className="toolbar-status">
          <div className="status-dot" />
          <span className="status-label">Ready</span>
        </div>
      </header>

      {/* ---- LEFT PANEL: WIDGET PALETTE ---- */}
      <aside className="editor-panel-left">
        <div className="panel-header">
          <span className="panel-title">Widgets</span>
          <span className="panel-count">{WIDGETS.length}</span>
        </div>
        <div className="widget-list">
          {Array.from(grouped.entries()).map(([category, widgets]) => (
            <div key={category}>
              <div className="widget-category">{category}</div>
              {widgets.map(w => (
                <div
                  key={w.id}
                  className="widget-item"
                  onClick={() => handleWidgetClick(w.id)}
                  onDoubleClick={() => handleDoubleClick(w.id)}
                  draggable
                  onDragStart={(e) => handleDragStart(e, w.id)}
                  title={`Drag ${w.name} to canvas (or double-click)`}
                >
                  <div className="widget-icon">{w.icon}</div>
                  <div className="widget-info">
                    <span className="widget-name">{w.name}</span>
                    <span className="widget-desc">{w.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </aside>

      {/* ---- CENTER: CANVAS ---- */}
      <main className="editor-canvas">
        {state.gridVisible && <div className="canvas-grid" />}
        <div
          ref={graphContainerRef}
          className="canvas-graph-container"
        />
        {!hasNodes && (
          <div className="canvas-empty-state">
            <div className="canvas-empty-icon">
              <IconTank />
            </div>
            <div className="canvas-empty-title">Drop widgets here</div>
            <div className="canvas-empty-hint">
              Drag from the palette or double-click to add
            </div>
          </div>
        )}
        <div className="canvas-scanline" />
        <div className="canvas-vignette" />
      </main>

      {/* ---- RIGHT PANEL: PROPERTIES ---- */}
      <aside className="editor-panel-right">
        <div className="panel-header">
          <span className="panel-title">Properties</span>
          {selectedNodeId && (() => {
            const node = graphRef.current?.getCellById(selectedNodeId) as Node | undefined;
            const widgetType = node?.getData()?.widgetType as string | undefined;
            const reg = widgetType ? getWidget(widgetType) : undefined;
            return reg ? <span className="panel-count">{reg.name}</span> : null;
          })()}
        </div>

        {selectedNodeId ? (() => {
          const node = graphRef.current?.getCellById(selectedNodeId) as Node | undefined;
          if (!node) return null;

          const pos = node.getPosition();
          const size = node.getSize();
          const nodeData = (node.getData() ?? {}) as Record<string, unknown>;
          const widgetType = nodeData.widgetType as string | undefined;
          const reg = widgetType ? getWidget(widgetType) : undefined;

          return (
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {/* Position & Size section */}
              <div className="props-section">
                <div className="props-section-header">
                  <span className="props-section-title">Transform</span>
                </div>
                <div className="props-section-body">
                  <div className="prop-row">
                    <span className="prop-label">X</span>
                    <input
                      className="prop-value"
                      type="number"
                      value={Math.round(pos.x)}
                      onChange={(e) => {
                        node.setPosition(Number(e.target.value), pos.y);
                        refreshPropertiesPanel();
                      }}
                    />
                  </div>
                  <div className="prop-row">
                    <span className="prop-label">Y</span>
                    <input
                      className="prop-value"
                      type="number"
                      value={Math.round(pos.y)}
                      onChange={(e) => {
                        node.setPosition(pos.x, Number(e.target.value));
                        refreshPropertiesPanel();
                      }}
                    />
                  </div>
                  <div className="prop-row">
                    <span className="prop-label">Width</span>
                    <input
                      className="prop-value"
                      type="number"
                      value={Math.round(size.width)}
                      onChange={(e) => {
                        node.resize(Number(e.target.value), size.height);
                        refreshPropertiesPanel();
                      }}
                    />
                  </div>
                  <div className="prop-row">
                    <span className="prop-label">Height</span>
                    <input
                      className="prop-value"
                      type="number"
                      value={Math.round(size.height)}
                      onChange={(e) => {
                        node.resize(size.width, Number(e.target.value));
                        refreshPropertiesPanel();
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Data Binding section */}
              <div className="props-section">
                <div className="props-section-header">
                  <span className="props-section-title">Data Binding</span>
                </div>
                <div className="props-section-body">
                  <div className="prop-row">
                    <span className="prop-label">Data Point</span>
                    <input
                      className="prop-value"
                      type="text"
                      value={String(nodeData.dataPointId ?? '')}
                      placeholder="Enter data point ID..."
                      onChange={(e) => {
                        node.setData({ dataPointId: e.target.value });
                        refreshPropertiesPanel();
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Widget-specific props section */}
              {reg && (() => {
                const widgetProps = getWidgetSpecificProps(widgetType!, nodeData);
                if (widgetProps.length === 0) return null;

                return (
                  <div className="props-section">
                    <div className="props-section-header">
                      <span className="props-section-title">Widget Props</span>
                    </div>
                    <div className="props-section-body">
                      {widgetProps.map((prop) => (
                        <div key={prop.key} className="prop-row">
                          <span className="prop-label">{prop.label}</span>
                          <input
                            className="prop-value"
                            type={prop.type === 'number' ? 'number' : 'text'}
                            value={String(prop.value ?? '')}
                            onChange={(e) => {
                              const val = prop.type === 'number'
                                ? Number(e.target.value)
                                : e.target.value;
                              node.setData({ [prop.key]: val });
                              refreshPropertiesPanel();
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          );
        })() : (
          <div className="props-empty">
            <div className="props-empty-icon">
              <IconSettings />
            </div>
            <div className="props-empty-title">No widget selected</div>
            <div className="props-empty-desc">
              Select a widget on the canvas to view and edit its properties
            </div>
          </div>
        )}
      </aside>

    </div>
  );
}
