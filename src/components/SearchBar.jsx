// ============================================================
// SearchBar — demuestra useRef para DOM sin re-render
// useRef mantiene una referencia al nodo del input.
// A diferencia de useState, cambiar ref.current NO provoca
// un re-render del componente.
// ============================================================
import { useRef, useCallback } from 'react'

export default function SearchBar({ value, onChange }) {
  // useRef: referencia al nodo <input> del DOM
  const inputRef = useRef(null)

  // Botón "Limpiar" → enfoca el input usando la ref
  // useCallback: estabiliza el handler (no se recrea en cada render)
  const handleClear = useCallback(() => {
    onChange('')                      // Limpia el valor
    inputRef.current?.focus()         // Regresar foco al input (DOM directo)
  }, [onChange])

  return (
    <div style={styles.wrapper}>
      <span style={styles.icon}>🔍</span>
      {/* ref conecta este nodo al DOM directamente sin causar re-render */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Buscar productos..."
        style={styles.input}
      />
      {value && (
        <button onClick={handleClear} style={styles.clearBtn}>
          ✕
        </button>
      )}
    </div>
  )
}

const styles = {
  wrapper: {
    display: 'flex',
    alignItems: 'center',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    padding: '0.5rem 1rem',
    gap: '0.5rem',
    flex: 1,
    maxWidth: '500px',
  },
  icon: { fontSize: '1rem', color: 'var(--text-secondary)' },
  input: {
    border: 'none',
    background: 'transparent',
    color: 'var(--text-primary)',
    fontSize: '0.95rem',
    flex: 1,
    outline: 'none',
  },
  clearBtn: {
    background: 'none',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    padding: '0 0.2rem',
  },
}
