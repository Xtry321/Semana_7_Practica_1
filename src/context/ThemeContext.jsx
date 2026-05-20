// ============================================================
// PASO 3: useContext — ThemeContext
// Gestiona el tema (oscuro/claro) de forma global.
// Sin Context, cada componente necesitaría recibir 'theme'
// y 'toggleTheme' como props (prop drilling).
// ============================================================
import { createContext, useContext, useState, useCallback } from 'react'

// 1. Crear el contexto con valor por defecto
const ThemeContext = createContext(null)

// 2. Provider: envuelve la app y expone el estado global
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark') // 'dark' | 'light'

  // useCallback: estabiliza la función para que los
  // consumidores no re-rendericen innecesariamente.
  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))
  }, []) // [] → nunca cambia de referencia

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// 3. Hook personalizado para consumir el contexto
// → Encapsula useContext y valida que se use dentro del Provider
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme debe usarse dentro de ThemeProvider')
  return ctx
}
