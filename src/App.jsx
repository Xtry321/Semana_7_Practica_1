// ============================================================
// App.jsx — Raíz de la aplicación
// Los Providers se anidan aquí para que toda la app tenga
// acceso a ThemeContext y CartContext sin prop drilling.
// ============================================================
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'

import { ThemeProvider, useTheme } from './context/ThemeContext.jsx'
import { CartProvider } from './context/CartContext.jsx'

import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Cart from './pages/Cart.jsx'
import NotFound from './pages/NotFound.jsx'

// Componente interno para aplicar la clase de tema al <html>
function ThemedApp() {
  const { theme } = useTheme()

  // useEffect: efecto secundario — manipula el DOM directamente.
  // Se ejecuta cada vez que 'theme' cambia.
  useEffect(() => {
    document.documentElement.className = theme === 'light' ? 'light' : ''
  }, [theme])

  return (
    <BrowserRouter>
      <Navbar />
      <main className="container" style={{ paddingTop: '5rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <ThemedApp />
      </CartProvider>
    </ThemeProvider>
  )
}
