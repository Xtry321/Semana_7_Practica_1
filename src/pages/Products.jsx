// ============================================================
// Products.jsx
// PASO 2: useFetch (useEffect + AbortController internamente)
// PASO 4: useMemo para filtrar/ordenar, useCallback para handlers
// ============================================================
import { useState, useMemo, useCallback } from 'react'
import { useFetch } from '../hooks/useFetch.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { useCart } from '../context/CartContext.jsx'
import { ENDPOINTS } from '../services/productService.js'
import ProductCard from '../components/ProductCard.jsx'
import SearchBar from '../components/SearchBar.jsx'

export default function Products() {
  const [search, setSearch]     = useState('')
  const [category, setCategory] = useState('all')
  const [sortBy, setSortBy]     = useState('default')

  // Hook personalizado: encapsula fetch + loading + error + cleanup
  const { data, loading, error } = useFetch(ENDPOINTS.products(100, 0))

  // Hook personalizado: evita filtrar en cada pulsación de tecla
  const debouncedSearch = useDebounce(search, 400)

  // useMemo: extrae categorías únicas solo cuando cambia 'data'
  const categories = useMemo(() => {
    if (!data?.products) return []
    const cats = [...new Set(data.products.map(p => p.category))]
    return cats.sort()
  }, [data])

  // --------------------------------------------------------
  // PASO 4: useMemo para filtros pesados
  // Sin useMemo este cálculo correría en CADA render del componente.
  // Con useMemo solo recalcula cuando cambian las dependencias.
  // --------------------------------------------------------
  const filteredProducts = useMemo(() => {
    if (!data?.products) return []

    let result = [...data.products]

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase()
      result = result.filter(
        p =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q)
      )
    }

    if (category !== 'all') {
      result = result.filter(p => p.category === category)
    }

    switch (sortBy) {
      case 'price-asc':  result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'rating':     result.sort((a, b) => b.rating - a.rating); break
      case 'discount':   result.sort((a, b) => b.discountPercentage - a.discountPercentage); break
      default: break
    }

    return result
  }, [data, debouncedSearch, category, sortBy])

  // --------------------------------------------------------
  // PASO 4: useCallback estabiliza la referencia de la función.
  // Sin useCallback: nueva función en cada render
  //   → React.memo en ProductCard se invalida → re-render de todas las cards
  // Con useCallback: misma referencia → memo funciona correctamente
  // --------------------------------------------------------
  const { addToCart } = useCart()
  const handleAddToCart = useCallback((product) => {
    addToCart(product)
  }, [addToCart])

  if (loading) return (
    <div className="state-wrapper">
      <div className="spinner" />
      <p>Cargando productos...</p>
    </div>
  )

  if (error) return (
    <div className="state-wrapper">
      <p className="error-msg">⚠ Error: {error}</p>
    </div>
  )

  return (
    <section>
      <h1 style={styles.heading}>Productos</h1>
      <p style={styles.sub}>
        Catálogo en tiempo real desde{' '}
        <a href="https://dummyjson.com" target="_blank" rel="noreferrer"
           style={{ color: 'var(--accent)' }}>
          dummyjson.com
        </a>
      </p>

      <div style={styles.controls}>
        <SearchBar value={search} onChange={setSearch} />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={styles.select}
        >
          <option value="all">Todas las categorías</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          style={styles.select}
        >
          <option value="default">Sin orden</option>
          <option value="price-asc">Precio: menor a mayor</option>
          <option value="price-desc">Precio: mayor a menor</option>
          <option value="rating">Mejor rating</option>
          <option value="discount">Mayor descuento</option>
        </select>
      </div>

      <p style={styles.count}>
        {filteredProducts.length} resultado{filteredProducts.length !== 1 ? 's' : ''}
        {debouncedSearch && ` para "${debouncedSearch}"`}
      </p>

      {filteredProducts.length === 0 ? (
        <div className="state-wrapper">
          <p>No se encontraron productos.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  )
}

const styles = {
  heading: { fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem' },
  sub: { color: 'var(--text-secondary)', marginBottom: '1.5rem' },
  controls: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  select: {
    padding: '0.55rem 1rem',
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    fontSize: '0.9rem',
    cursor: 'pointer',
  },
  count: {
    color: 'var(--text-secondary)',
    fontSize: '0.85rem',
    marginBottom: '0.5rem',
  },
}
