// ============================================================
// PASO 5: Hook Personalizado — useDebounce
// Retrasa la actualización de un valor hasta que el usuario
// deja de escribir. Evita llamadas a la API en cada tecla.
// ============================================================
import { useState, useEffect } from 'react'

/**
 * @param {any} value  - Valor a "debouncear"
 * @param {number} delay - Milisegundos de espera
 * @returns {any} - Valor estabilizado
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    // Programa la actualización después del delay
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    // Cleanup: cancela el timer si 'value' cambia antes del delay
    // Esto es lo que produce el efecto "debounce"
    return () => clearTimeout(timer)

  }, [value, delay])

  return debouncedValue
}
