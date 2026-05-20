// ============================================================
// PASO 3 + useReducer: CartContext
// El carrito usa useReducer porque el estado es complejo:
// múltiples acciones (add, remove, clear) sobre un array.
// useReducer > useState cuando hay lógica de transición clara.
// ============================================================
import { createContext, useContext, useReducer, useCallback } from 'react'

// --- Reducer: lógica pura de transición de estado ---
// Recibe el estado actual y una acción, devuelve el nuevo estado.
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.find(item => item.id === action.payload.id)
      if (exists) {
        // Si ya existe, incrementar cantidad
        return state.map(item =>
          item.id === action.payload.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      }
      return [...state, { ...action.payload, qty: 1 }]
    }
    case 'REMOVE':
      return state.filter(item => item.id !== action.payload)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

const CartContext = createContext(null)

export function CartProvider({ children }) {
  // useReducer(reducer, initialState)
  const [cart, dispatch] = useReducer(cartReducer, [])

  // useCallback: las funciones no cambian de referencia en cada render,
  // evitando re-renders innecesarios en los consumidores.
  const addToCart = useCallback((product) => {
    dispatch({ type: 'ADD', payload: product })
  }, [])

  const removeFromCart = useCallback((id) => {
    dispatch({ type: 'REMOVE', payload: id })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalItems }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider')
  return ctx
}
