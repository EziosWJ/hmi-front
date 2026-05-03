import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Graph } from '@antv/x6';
import { registerAllWidgets } from '../widgets';
import { loadPanelFromStorage, applyPanelToGraph } from '../utils/panelStorage';
import { useMockData } from '../utils/mockData';
import type { PanelData } from '../types/panel';
import './Runtime.css';

// Register all widgets as x6 React shapes (shared with Editor)
registerAllWidgets();

export default function Runtime() {
  const navigate = useNavigate();

  const graphContainerRef = useRef<HTMLDivElement>(null);
  const graphRef = useRef<Graph | null>(null);

  // Load panel data once on mount
  const [panelData, setPanelData] = useState<PanelData | null>(null);

  useEffect(() => {
    const data = loadPanelFromStorage();
    if (data) {
      setPanelData(data);
    }
  }, []);

  // Drive widget values with mock data
  const mockValues = useMockData(panelData?.dataPoints ?? []);

  // Create the x6 Graph on mount (read-only)
  useEffect(() => {
    const container = graphContainerRef.current;
    if (!container) return;

    const graph = new Graph({
      container,
      autoResize: container,
      background: false,
      grid: false,
      // Allow zoom and pan for viewing, but no editing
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

    // Make the graph read-only: prevent node movement and disable selection
    graph.on('node:mousedown', ({ e }) => e.stopPropagation());
    graph.disableSelection();

    graphRef.current = graph;

    return () => {
      graph.dispose();
      graphRef.current = null;
    };
  }, []);

  // Apply panel data to graph once both graph and data are ready
  useEffect(() => {
    const graph = graphRef.current;
    if (!graph || !panelData) return;
    applyPanelToGraph(graph, panelData);
  }, [panelData]);

  // Push mock data values into widget nodes
  useEffect(() => {
    const graph = graphRef.current;
    if (!graph || !panelData) return;

    for (const widget of panelData.widgets) {
      if (!widget.dataPointId) continue;
      const value = mockValues.get(widget.dataPointId);
      if (value === undefined) continue;

      const node = graph.getCellById(widget.id);
      if (node) {
        // Merge value into existing node data; effect: ['data'] triggers re-render
        node.setData({ value });
      }
    }
  }, [mockValues, panelData]);

  // Check if we have a panel to display
  const hasPanel = panelData && panelData.widgets.length > 0;

  return (
    <div className="runtime">
      <header className="runtime-toolbar">
        <div className="toolbar-logo">
          <div className="toolbar-logo-icon" style={{ color: 'var(--hmi-cyan)' }}>
            <svg viewBox="0 0 28 28" fill="none">
              <rect x="2" y="2" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
              <rect x="6" y="6" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 10v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M18 10v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M10 14h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="14" cy="14" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <div className="toolbar-title">
            <span>HMI</span> Runtime
          </div>
        </div>

        <div className="toolbar-spacer" />

        <button className="toolbar-btn-text" onClick={() => navigate('/editor')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          Back to Editor
        </button>

        <div className="toolbar-status">
          <div className="status-dot status-dot--live" />
          <span className="status-label">
            {hasPanel ? 'Live' : 'No Panel'}
          </span>
        </div>
      </header>

      <main className="runtime-canvas">
        {hasPanel ? (
          <div
            ref={graphContainerRef}
            className="runtime-graph-container"
          />
        ) : (
          <div className="runtime-empty">
            <div className="runtime-empty-title">No panel loaded</div>
            <div className="runtime-empty-desc">
              Save a panel in the editor, then load it here to view in runtime mode.
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
