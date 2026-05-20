// ============================================================
// ProductCard — envuelta en React.memo
// React.memo: el componente solo re-renderiza si sus props
// cambian (comparación superficial). Necesario en grids grandes.
// La función 'onAddToCart' debe ser estable (useCallback en el padre)
// para que memo funcione correctamente.
// ============================================================
import { memo } from 'react'
import { useNavigate } from 'react-router-dom'

const ProductCard = memo(function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate()

  const discountedPrice = (
    product.price * (1 - product.discountPercentage / 100)
  ).toFixed(2)

  return (
    <article style={styles.card}>
      {/* Imagen */}
      <div style={styles.imgWrapper} onClick={() => navigate(`/products/${product.id}`)}>
        <img
          src={product.thumbnail}
          alt={product.title}
          style={styles.img}
          loading="lazy"
        />
        {product.discountPercentage > 5 && (
          <span style={styles.discount}>
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>

      {/* Info */}
      <div style={styles.body}>
        <span style={styles.category}>{product.category}</span>
        <h3
          style={styles.title}
          onClick={() => navigate(`/products/${product.id}`)}
        >
          {product.title}
        </h3>

        {/* Precio */}
        <div style={styles.priceRow}>
          <span style={styles.finalPrice}>${discountedPrice}</span>
          <span style={styles.originalPrice}>${product.price.toFixed(2)}</span>
        </div>

        {/* Rating y stock */}
        <div style={styles.meta}>
          <span>⭐ {product.rating.toFixed(1)}</span>
          <span style={{
            color: product.stock < 10 ? 'var(--danger)' : 'var(--success)',
            fontSize: '0.75rem',
          }}>
            {product.stock < 10 ? `⚠ Solo ${product.stock}` : '✓ En stock'}
          </span>
        </div>

        {/* Botón — llama la función estabilizada por useCallback del padre */}
        <button
          style={styles.btn}
          onClick={() => onAddToCart(product)}
        >
          + Agregar al carrito
        </button>
      </div>
    </article>
  )
})

export default ProductCard

const styles = {
  card: {
    background: 'var(--bg-card)',
    borderRadius: 'var(--radius)',
    border: '1px solid var(--border)',
    overflow: 'hidden',
    transition: 'transform var(--transition), box-shadow var(--transition)',
    cursor: 'default',
  },
  imgWrapper: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden',
    cursor: 'pointer',
    background: '#fff',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    padding: '0.5rem',
    transition: 'transform 0.3s ease',
  },
  discount: {
    position: 'absolute',
    top: '8px',
    right: '8px',
    background: 'var(--danger)',
    color: '#fff',
    padding: '2px 8px',
    borderRadius: '6px',
    fontSize: '0.75rem',
    fontWeight: 700,
  },
  body: {
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  category: {
    fontSize: '0.7rem',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: 'var(--accent)',
    fontWeight: 600,
  },
  title: {
    fontSize: '0.9rem',
    fontWeight: 600,
    lineHeight: 1.4,
    cursor: 'pointer',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  },
  priceRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  finalPrice: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: 'var(--accent)',
  },
  originalPrice: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    textDecoration: 'line-through',
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
  },
  btn: {
    marginTop: '0.5rem',
    padding: '0.6rem',
    background: 'var(--accent)',
    color: '#fff',
    borderRadius: '8px',
    fontWeight: 600,
    fontSize: '0.85rem',
    transition: 'background var(--transition)',
  },
}
