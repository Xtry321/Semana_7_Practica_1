// ============================================================
// ProductDetail.jsx
// PASO 2: useEffect con async/await + AbortController
// PASO 4: useRef para scroll automático sin causar re-render
// ============================================================
import { useEffect, useRef, useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ENDPOINTS } from '../services/productService.js'
import { useCart } from '../context/CartContext.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const [product, setProduct]   = useState(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [added, setAdded]       = useState(false)

  // useRef: referencia al div raíz para scroll automático.
  // Cambiar ref.current NO provoca re-render (diferencia con useState).
  const topRef = useRef(null)

  // --------------------------------------------------------
  // PASO 2: useEffect con async/await + AbortController
  // En StrictMode (desarrollo), useEffect se llama DOS VECES.
  // AbortController cancela la primera petición, evitando
  // duplicados. En producción esto NO ocurre.
  // --------------------------------------------------------
  useEffect(() => {
    if (!id) return

    const controller = new AbortController()

    const fetchProduct = async () => {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch(ENDPOINTS.productById(id), {
          signal: controller.signal,
        })
        if (!res.ok) throw new Error(`Producto no encontrado (${res.status})`)
        const data = await res.json()
        setProduct(data)

        // PASO 4: manipulación directa del DOM via ref, sin setState
        topRef.current?.scrollIntoView({ behavior: 'smooth' })

      } catch (err) {
        // AbortError = componente desmontado, ignorar
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()

    // Cleanup: cancela la petición si el usuario navega antes de que cargue
    return () => controller.abort()

  }, [id])

  const handleAdd = useCallback(() => {
    if (!product) return
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }, [product, addToCart])

  if (loading) return (
    <div className="state-wrapper">
      <div className="spinner" />
      <p>Cargando producto...</p>
    </div>
  )

  if (error) return (
    <div className="state-wrapper">
      <p className="error-msg">⚠ {error}</p>
      <button onClick={() => navigate('/products')} style={styles.backBtn}>
        ← Volver
      </button>
    </div>
  )

  if (!product) return null

  const discountedPrice = (
    product.price * (1 - product.discountPercentage / 100)
  ).toFixed(2)

  return (
    <div ref={topRef}>
      <button onClick={() => navigate('/products')} style={styles.backBtn}>
        ← Volver a productos
      </button>

      <div style={styles.detail}>
        <div style={styles.imgSection}>
          <img
            src={product.images?.[0] || product.thumbnail}
            alt={product.title}
            style={styles.img}
          />
        </div>

        <div style={styles.info}>
          <span style={styles.category}>{product.category}</span>
          <h1 style={styles.title}>{product.title}</h1>
          <p style={styles.brand}>Marca: <strong>{product.brand || 'N/A'}</strong></p>
          <p style={styles.description}>{product.description}</p>

          <div style={styles.priceBox}>
            <span style={styles.finalPrice}>${discountedPrice}</span>
            <span style={styles.originalPrice}>${product.price.toFixed(2)}</span>
            <span style={styles.discountBadge}>
              -{Math.round(product.discountPercentage)}%
            </span>
          </div>

          <div style={styles.metaGrid}>
            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Rating</span>
              <span>⭐ {product.rating.toFixed(1)}</span>
            </div>
            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Stock</span>
              <span style={{ color: product.stock < 10 ? 'var(--danger)' : 'var(--success)' }}>
                {product.stock} uds.
              </span>
            </div>
            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Garantía</span>
              <span>{product.warrantyInformation}</span>
            </div>
            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Envío</span>
              <span>{product.shippingInformation}</span>
            </div>
          </div>

          <button
            style={{ ...styles.addBtn, background: added ? 'var(--success)' : 'var(--accent)' }}
            onClick={handleAdd}
          >
            {added ? '✓ Agregado al carrito' : '+ Agregar al carrito'}
          </button>
        </div>
      </div>

      {product.reviews?.length > 0 && (
        <div style={styles.reviews}>
          <h2 style={styles.reviewsTitle}>Reseñas ({product.reviews.length})</h2>
          {product.reviews.map((r, i) => (
            <div key={i} style={styles.review}>
              <div style={styles.reviewHeader}>
                <strong>{r.reviewerName}</strong>
                <span>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  backBtn: {
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '0.5rem 1rem',
    fontSize: '0.9rem',
    marginBottom: '1.5rem',
  },
  detail: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2rem',
    marginBottom: '2rem',
  },
  imgSection: {
    background: '#fff',
    borderRadius: 'var(--radius)',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '350px',
    padding: '1rem',
  },
  img: { maxHeight: '350px', objectFit: 'contain' },
  info: { display: 'flex', flexDirection: 'column', gap: '0.8rem' },
  category: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: 'var(--accent)',
    fontWeight: 700,
  },
  title: { fontSize: '1.6rem', fontWeight: 800, lineHeight: 1.2 },
  brand: { fontSize: '0.9rem', color: 'var(--text-secondary)' },
  description: { color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' },
  priceBox: { display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' },
  finalPrice: { fontSize: '2rem', fontWeight: 800, color: 'var(--accent)' },
  originalPrice: {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
    textDecoration: 'line-through',
  },
  discountBadge: {
    background: 'var(--danger)',
    color: '#fff',
    padding: '2px 10px',
    borderRadius: '6px',
    fontSize: '0.85rem',
    fontWeight: 700,
  },
  metaGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '0.75rem',
    background: 'var(--bg-card)',
    borderRadius: 'var(--radius)',
    padding: '1rem',
    border: '1px solid var(--border)',
  },
  metaItem: { display: 'flex', flexDirection: 'column', gap: '0.2rem' },
  metaLabel: { fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' },
  addBtn: {
    padding: '0.9rem',
    color: '#fff',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: 700,
    transition: 'background 0.3s',
  },
  reviews: { marginTop: '2rem' },
  reviewsTitle: { fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' },
  review: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '1rem',
    marginBottom: '0.75rem',
  },
  reviewHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' },
}
