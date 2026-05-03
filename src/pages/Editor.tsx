import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Graph } from '@antv/x6';
import './Editor.css';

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

const IconPipe = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 8h6v8H4" />
    <path d="M14 8h6v8h-6" />
    <path d="M10 12h4" />
    <path d="M7 8v-4" />
    <path d="M17 8v-4" />
  </svg>
);

const IconValve = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h4l4-5v10l-4-5H4" />
    <path d="M16 7v10" />
    <path d="M13 7h6" />
    <path d="M16 12h4l-2-2" />
  </svg>
);

const IconMotor = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 4v2" />
    <path d="M12 18v2" />
    <path d="M12 12l5-5" />
  </svg>
);

const IconChart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20V10l4 3 4-6 4 4 4-8" />
    <path d="M4 20h16" />
  </svg>
);

const IconSlider = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h16" />
    <circle cx="14" cy="12" r="3" fill="currentColor" opacity="0.3" />
    <circle cx="14" cy="12" r="1.5" fill="currentColor" stroke="none" />
    <path d="M4 8v8" />
    <path d="M20 8v8" />
  </svg>
);

const IconImage = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="M4 16l4-4 3 3 4-5 5 6" />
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
  { id: 'text',       name: 'Text Label',  desc: 'Static text',      icon: <IconText />,        category: 'Display' },
  { id: 'chart',      name: 'Trend Chart', desc: 'Time series',      icon: <IconChart />,       category: 'Display' },
  { id: 'button',     name: 'Push Button', desc: 'Momentary switch',  icon: <IconButton />,      category: 'Control' },
  { id: 'slider',     name: 'Slider',      desc: 'Analog input',     icon: <IconSlider />,      category: 'Control' },
  { id: 'valve',      name: 'Valve',       desc: 'Flow control',     icon: <IconValve />,       category: 'Process' },
  { id: 'motor',      name: 'Motor',       desc: 'Drive unit',       icon: <IconMotor />,       category: 'Process' },
  { id: 'tank',       name: 'Tank',        desc: 'Level vessel',     icon: <IconTank />,        category: 'Process' },
  { id: 'pipe',       name: 'Pipe',        desc: 'Flow line',        icon: <IconPipe />,        category: 'Process' },
  { id: 'image',      name: 'Image',       desc: 'Bitmap graphic',   icon: <IconImage />,       category: 'Layout' },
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
    setState(s => ({ ...s, saved: true }));
    setTimeout(() => {
      setState(s => ({ ...s, saved: false }));
    }, 2000);
  }, []);

  const handleWidgetClick = useCallback((id: string) => {
    setState(s => ({
      ...s,
      selectedWidget: s.selectedWidget === id ? null : id,
    }));
  }, []);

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

        {/* Save */}
        <div className="toolbar-group" style={{ borderLeft: 'none', marginLeft: 0, paddingLeft: 4 }}>
          <button
            className={`toolbar-btn-text ${state.saved ? 'toolbar-btn-text--saved' : ''}`}
            onClick={handleSave}
            title="Save project (Ctrl+S)"
          >
            <IconSave />
            {state.saved ? 'Saved' : 'Save'}
          </button>
        </div>

        {/* Go to Runtime */}
        <div className="toolbar-group" style={{ borderLeft: 'none', marginLeft: 0, paddingLeft: 4 }}>
          <button
            className="toolbar-btn-text toolbar-btn-text--runtime"
            onClick={() => navigate('/runtime')}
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
                  draggable
                  title={`Drag ${w.name} to canvas`}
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
        <div className="canvas-scanline" />
        <div className="canvas-vignette" />
      </main>

      {/* ---- RIGHT PANEL: PROPERTIES ---- */}
      <aside className="editor-panel-right">
        <div className="panel-header">
          <span className="panel-title">Properties</span>
          {state.selectedWidget && (
            <span className="panel-count">
              {WIDGETS.find(w => w.id === state.selectedWidget)?.name ?? ''}
            </span>
          )}
        </div>

        {state.selectedWidget ? (
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {/* Transform section */}
            <div className="props-section">
              <div className="props-section-header">
                <span className="props-section-title">Transform</span>
                <svg className="props-section-toggle" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
              <div className="props-section-body">
                <div className="prop-row">
                  <span className="prop-label">X</span>
                  <input className="prop-value" type="text" defaultValue="0" />
                </div>
                <div className="prop-row">
                  <span className="prop-label">Y</span>
                  <input className="prop-value" type="text" defaultValue="0" />
                </div>
                <div className="prop-row">
                  <span className="prop-label">Width</span>
                  <input className="prop-value" type="text" defaultValue="200" />
                </div>
                <div className="prop-row">
                  <span className="prop-label">Height</span>
                  <input className="prop-value" type="text" defaultValue="120" />
                </div>
                <div className="prop-row">
                  <span className="prop-label">Rotation</span>
                  <input className="prop-value" type="text" defaultValue="0°" />
                </div>
              </div>
            </div>

            {/* Appearance section */}
            <div className="props-section">
              <div className="props-section-header">
                <span className="props-section-title">Appearance</span>
                <svg className="props-section-toggle" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
              <div className="props-section-body">
                <div className="prop-row">
                  <span className="prop-label">Fill</span>
                  <input className="prop-value" type="text" defaultValue="#0d1117" />
                </div>
                <div className="prop-row">
                  <span className="prop-label">Stroke</span>
                  <input className="prop-value" type="text" defaultValue="#00e5ff" />
                </div>
                <div className="prop-row">
                  <span className="prop-label">Opacity</span>
                  <input className="prop-value" type="text" defaultValue="100%" />
                </div>
              </div>
            </div>

            {/* Data binding section */}
            <div className="props-section">
              <div className="props-section-header">
                <span className="props-section-title">Data Binding</span>
                <svg className="props-section-toggle" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
              <div className="props-section-body">
                <div className="prop-row">
                  <span className="prop-label">Tag</span>
                  <input className="prop-value" type="text" defaultValue="" placeholder="PLC tag..." />
                </div>
                <div className="prop-row">
                  <span className="prop-label">Update</span>
                  <input className="prop-value" type="text" defaultValue="1000ms" />
                </div>
              </div>
            </div>
          </div>
        ) : (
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
