// ============================================================
// Cart.jsx — Consume CartContext gestionado con useReducer
// ============================================================
import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { cart, removeFromCart, clearCart, totalItems } = useCart()
  const navigate = useNavigate()

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0)

  // useCallback: estabiliza el handler de eliminar
  const handleRemove = useCallback((id) => {
    removeFromCart(id)
  }, [removeFromCart])

  if (cart.length === 0) return (
    <div className="state-wrapper">
      <p style={{ fontSize: '3rem' }}>🛒</p>
      <p>Tu carrito está vacío</p>
      <button
        onClick={() => navigate('/products')}
        style={styles.btn}
      >
        Ir a productos
      </button>
    </div>
  )

  return (
    <section>
      <div style={styles.header}>
        <h1 style={styles.heading}>Carrito ({totalItems} items)</h1>
        <button onClick={clearCart} style={styles.clearBtn}>
          Vaciar carrito
        </button>
      </div>

      <div style={styles.list}>
        {cart.map(item => (
          <div key={item.id} style={styles.item}>
            <img src={item.thumbnail} alt={item.title} style={styles.thumb} />
            <div style={styles.itemInfo}>
              <p style={styles.itemTitle}>{item.title}</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                ${item.price.toFixed(2)} × {item.qty}
              </p>
            </div>
            <div style={styles.itemRight}>
              <strong style={{ color: 'var(--accent)' }}>
                ${(item.price * item.qty).toFixed(2)}
              </strong>
              <button
                onClick={() => handleRemove(item.id)}
                style={styles.removeBtn}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.totalBox}>
        <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>Total estimado</span>
        <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)' }}>
          ${total.toFixed(2)}
        </span>
      </div>
    </section>
  )
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  heading: { fontSize: '1.8rem', fontWeight: 800 },
  clearBtn: {
    padding: '0.5rem 1rem',
    background: 'var(--danger)',
    color: '#fff',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
  list: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '1rem',
  },
  thumb: {
    width: '70px',
    height: '70px',
    objectFit: 'contain',
    background: '#fff',
    borderRadius: '8px',
    padding: '4px',
  },
  itemInfo: { flex: 1 },
  itemTitle: { fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.3rem' },
  itemRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '0.5rem',
  },
  removeBtn: {
    background: 'none',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    padding: '0.2rem 0.4rem',
    border: '1px solid var(--border)',
    borderRadius: '6px',
  },
  totalBox: {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: '1.5rem',
    marginTop: '1.5rem',
    padding: '1rem',
    background: 'var(--bg-card)',
    borderRadius: 'var(--radius)',
    border: '1px solid var(--border)',
  },
  btn: {
    padding: '0.7rem 1.5rem',
    background: 'var(--accent)',
    color: '#fff',
    borderRadius: '8px',
    fontWeight: 600,
    fontSize: '0.95rem',
  },
}
