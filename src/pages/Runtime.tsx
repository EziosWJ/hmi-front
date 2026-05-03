import { useNavigate } from 'react-router-dom'
import './Runtime.css'

export default function Runtime() {
  const navigate = useNavigate()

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
          <span className="status-label">Live</span>
        </div>
      </header>

      <main className="runtime-canvas">
        <div className="runtime-empty">
          <div className="runtime-empty-title">No panel loaded</div>
          <div className="runtime-empty-desc">
            Save a panel in the editor, then load it here to view in runtime mode.
          </div>
        </div>
      </main>
    </div>
  )
}
