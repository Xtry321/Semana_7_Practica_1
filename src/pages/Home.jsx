import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'

export default function Home() {
  const navigate = useNavigate()
  const { theme } = useTheme()

  return (
    <div style={styles.hero}>
      <div style={styles.badge}>SEMANA 07 — IS093A</div>
      <h1 style={styles.title}>
        React Hooks
        <span style={styles.accent}> Avanzados</span>
      </h1>
      <p style={styles.subtitle}>
        SPA con useState, useEffect, useContext, useRef,
        useReducer, useCallback, useMemo y Hooks Personalizados
      </p>

      <div style={styles.actions}>
        <button style={styles.btnPrimary} onClick={() => navigate('/products')}>
          Ver Productos →
        </button>
        <button style={styles.btnSecondary} onClick={() => navigate('/cart')}>
          Mi Carrito 🛒
        </button>
      </div>

      {/* Cards de conceptos */}
      <div style={styles.cards}>
        {CONCEPTS.map(c => (
          <div key={c.hook} style={styles.card}>
            <span style={styles.cardIcon}>{c.icon}</span>
            <strong style={styles.cardHook}>{c.hook}</strong>
            <p style={styles.cardDesc}>{c.desc}</p>
          </div>
        ))}
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '1rem' }}>
        Tema activo: <strong style={{ color: 'var(--accent)' }}>{theme}</strong>
        {' '}— cámbialo desde el Navbar ☝️
      </p>
    </div>
  )
}

const CONCEPTS = [
  { hook: 'useContext', icon: '🌐', desc: 'Tema global y carrito sin prop drilling' },
  { hook: 'useReducer', icon: '⚙️', desc: 'Lógica del carrito con acciones tipadas' },
  { hook: 'useMemo',    icon: '⚡', desc: 'Filtros de productos memoizados' },
  { hook: 'useCallback',icon: '🔒', desc: 'Callbacks estables para React.memo' },
  { hook: 'useRef',     icon: '🎯', desc: 'Focus en búsqueda sin re-render' },
  { hook: 'useFetch',   icon: '🪝', desc: 'Hook personalizado con AbortController' },
]

const styles = {
  hero: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '3rem 1rem 4rem',
    gap: '1.5rem',
  },
  badge: {
    background: 'var(--accent)',
    color: '#fff',
    padding: '0.3rem 1rem',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.08em',
  },
  title: {
    fontSize: 'clamp(2rem, 6vw, 3.5rem)',
    fontWeight: 800,
    lineHeight: 1.1,
  },
  accent: { color: 'var(--accent)' },
  subtitle: {
    color: 'var(--text-secondary)',
    maxWidth: '520px',
    lineHeight: 1.6,
    fontSize: '1rem',
  },
  actions: { display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' },
  btnPrimary: {
    padding: '0.8rem 2rem',
    background: 'var(--accent)',
    color: '#fff',
    borderRadius: '10px',
    fontWeight: 700,
    fontSize: '1rem',
  },
  btnSecondary: {
    padding: '0.8rem 2rem',
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    fontWeight: 600,
    fontSize: '1rem',
  },
  cards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '1rem',
    width: '100%',
    maxWidth: '900px',
    marginTop: '1rem',
  },
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '1.2rem',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  cardIcon: { fontSize: '1.5rem' },
  cardHook: { color: 'var(--accent)', fontSize: '0.9rem' },
  cardDesc: { color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: 1.4 },
}
