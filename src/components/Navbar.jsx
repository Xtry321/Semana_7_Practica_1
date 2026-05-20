// ============================================================
// Navbar — consume ThemeContext y CartContext
// Demuestra useContext sin prop drilling: el Navbar obtiene
// 'theme', 'toggleTheme' y 'totalItems' directamente del contexto.
// ============================================================
import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { totalItems } = useCart()

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.inner}>
        {/* Brand */}
        <NavLink to="/" style={styles.brand}>
          🛒 <span style={styles.brandText}>Shop SPA</span>
          <span style={styles.semana}>Semana 7</span>
        </NavLink>

        {/* Links */}
        <ul style={styles.links}>
          <li>
            <NavLink
              to="/"
              end
              style={({ isActive }) => ({
                ...styles.link,
                color: isActive ? 'var(--accent)' : 'var(--text-primary)',
              })}
            >
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/products"
              style={({ isActive }) => ({
                ...styles.link,
                color: isActive ? 'var(--accent)' : 'var(--text-primary)',
              })}
            >
              Productos
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/cart"
              style={({ isActive }) => ({
                ...styles.link,
                color: isActive ? 'var(--accent)' : 'var(--text-primary)',
                position: 'relative',
              })}
            >
              Carrito
              {totalItems > 0 && (
                <span style={styles.badge}>{totalItems}</span>
              )}
            </NavLink>
          </li>
        </ul>

        {/* Toggle tema */}
        <button onClick={toggleTheme} style={styles.themeBtn}>
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border)',
    backdropFilter: 'blur(10px)',
    height: '60px',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '100%',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '1.1rem',
    fontWeight: 700,
  },
  brandText: {
    color: 'var(--accent)',
  },
  semana: {
    fontSize: '0.65rem',
    color: 'var(--text-secondary)',
    fontWeight: 400,
    marginLeft: '0.25rem',
  },
  links: {
    display: 'flex',
    gap: '2rem',
    listStyle: 'none',
  },
  link: {
    fontWeight: 500,
    transition: 'color 0.2s',
    fontSize: '0.95rem',
  },
  badge: {
    position: 'absolute',
    top: '-8px',
    right: '-14px',
    background: 'var(--accent)',
    color: '#fff',
    borderRadius: '50%',
    width: '18px',
    height: '18px',
    fontSize: '0.65rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
  },
  themeBtn: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '0.4rem 0.6rem',
    fontSize: '1.1rem',
    transition: 'background var(--transition)',
  },
}
