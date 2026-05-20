// ============================================================
// Capa de servicios: separa la lógica HTTP de los componentes.
// Los componentes no deben conocer URLs directamente.
// ============================================================
const BASE_URL = 'https://dummyjson.com'

export const ENDPOINTS = {
  products: (limit = 30, skip = 0) =>
    `${BASE_URL}/products?limit=${limit}&skip=${skip}`,
  productById: (id) =>
    `${BASE_URL}/products/${id}`,
  productsByCategory: (category) =>
    `${BASE_URL}/products/category/${category}`,
  categories: () =>
    `${BASE_URL}/products/categories`,
  search: (q) =>
    `${BASE_URL}/products/search?q=${encodeURIComponent(q)}`,
}
