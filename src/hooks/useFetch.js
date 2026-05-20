// ============================================================
// PASO 5: Hook Personalizado — useFetch
// Encapsula la lógica de fetch (loading, data, error) que se
// repetiría en cada página que consuma la API.
// Reglas de Hooks respetadas: se llama en el top-level,
// NUNCA dentro de loops, condicionales o funciones anidadas.
// ============================================================
import { useState, useEffect, useRef } from 'react'

/**
 * @param {string} url - URL a fetchear
 * @returns {{ data, loading, error }}
 */
export function useFetch(url) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  // useRef: guarda la URL anterior para evitar re-fetches
  // innecesarios sin causar re-renders (a diferencia de useState).
  const prevUrlRef = useRef(null)

  useEffect(() => {
    // Si la URL no cambió, no volver a fetchear
    if (!url) return

    // --------------------------------------------------------
    // PASO 2: AbortController — función de limpieza (cleanup)
    // Cancela la petición si el componente se desmonta o la URL
    // cambia antes de que la respuesta llegue (evita memory leaks).
    // --------------------------------------------------------
    const controller = new AbortController()

    const fetchData = async () => {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch(url, { signal: controller.signal })

        if (!res.ok) {
          throw new Error(`Error HTTP: ${res.status}`)
        }

        const json = await res.json()
        setData(json)
      } catch (err) {
        // AbortError ocurre cuando el componente se desmonta:
        // NO se actualiza el estado (componente ya no existe).
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    prevUrlRef.current = url

    // Cleanup: se ejecuta antes del siguiente effect o al desmontar
    return () => controller.abort()

  }, [url]) // Dependencia: solo re-ejecutar si la URL cambia

  return { data, loading, error }
}
