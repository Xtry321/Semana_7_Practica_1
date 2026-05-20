// ============================================================
// PASO 1: Ciclo de render — React.StrictMode + Profiler
// StrictMode invoca los componentes DOS VECES en desarrollo
// para detectar efectos secundarios inesperados.
// Profiler mide cuánto tarda cada render (usar en DevTools).
// ============================================================
import { StrictMode, Profiler } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Callback del Profiler: se ejecuta en cada commit de render.
// id = nombre del árbol, phase = 'mount' | 'update'
// actualDuration = tiempo real de renderizado en ms
function onRenderCallback(id, phase, actualDuration) {
  console.info(`[Profiler] ${id} — fase: ${phase} — ${actualDuration.toFixed(2)}ms`)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Profiler envuelve el árbol completo para medir renders */}
    <Profiler id="ShopSPA" onRender={onRenderCallback}>
      <App />
    </Profiler>
  </StrictMode>
)
