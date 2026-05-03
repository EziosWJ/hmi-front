import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Editor from './pages/Editor'
import Runtime from './pages/Runtime'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/editor" element={<Editor />} />
        <Route path="/runtime" element={<Runtime />} />
        <Route path="*" element={<Navigate to="/editor" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
