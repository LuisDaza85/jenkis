// Ejemplo de uso de la API de NaturaPiscis

const fetch = require("node-fetch")

// URL base de la API
const API_URL = "http://localhost:3001/api"

// Token de autenticación (simulado)
const AUTH_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NSwicm9sIjoiY29uc3VtaWRvciIsIm5vbWJyZSI6IkFuYSBNYXJ0w61uZXoiLCJlbWFpbCI6ImFuYS5tYXJ0aW5lekBleGFtcGxlLmNvbSIsImlhdCI6MTY4MjUwMDAwMCwiZXhwIjoxNjgyNTg2NDAwfQ.8y7L6zJ3qW3yKlT7F7X8X8JjJX8X8JjJX8X8JjJX8X8"

// Función para realizar peticiones a la API
async function apiRequest(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`

  // Configuración por defecto
  const defaultOptions = {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${AUTH_TOKEN}`,
    },
  }

  // Combinar opciones
  const requestOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...(options.headers || {}),
    },
  }

  try {
    const response = await fetch(url, requestOptions)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || "Error en la petición")
    }

    return data
  } catch (error) {
    console.error(`Error en la petición a ${endpoint}:`, error)
    throw error
  }
}

// Ejemplos de uso

// 1. Obtener categorías (endpoint público)
async function getCategorias() {
  try {
    const categorias = await apiRequest("/categorias", {
      method: "GET",
      headers: { Authorization: "" }, // Sin token para endpoints públicos
    })
    console.log("Categorías:", categorias)
    return categorias
  } catch (error) {
    console.error("Error al obtener categorías:", error)
  }
}

// 2. Buscar productos (endpoint público)
async function buscarProductos(query = "", categoria = "Todos", ordenar = "") {
  try {
    const params = new URLSearchParams()
    if (query) params.append("q", query)
    if (categoria) params.append("categoria", categoria)
    if (ordenar) params.append("ordenar", ordenar)

    const productos = await apiRequest(`/productos/buscar?${params.toString()}`, {
      method: "GET",
      headers: { Authorization: "" }, // Sin token para endpoints públicos
    })
    console.log("Productos encontrados:", productos)
    return productos
  } catch (error) {
    console.error("Error al buscar productos:", error)
  }
}

// 3. Obtener perfil del usuario (endpoint autenticado)
async function getPerfil() {
  try {
    const perfil = await apiRequest("/perfil")
    console.log("Perfil del usuario:", perfil)
    return perfil
  } catch (error) {
    console.error("Error al obtener perfil:", error)
  }
}

// 4. Obtener carrito (endpoint autenticado)
async function getCarrito() {
  try {
    const carrito = await apiRequest("/carrito")
    console.log("Carrito:", carrito)
    return carrito
  } catch (error) {
    console.error("Error al obtener carrito:", error)
  }
}

// 5. Crear un pedido (endpoint autenticado)
async function crearPedido() {
  try {
    const pedidoData = {
      direccion_id: 1,
      metodo_pago_id: 1,
      metodo_envio: "standard",
      items: [
        { producto_id: 1, cantidad: 2 },
        { producto_id: 7, cantidad: 1 },
      ],
      notas: "Entregar en horario de tarde",
    }

    const resultado = await apiRequest("/pedidos", {
      method: "POST",
      body: JSON.stringify(pedidoData),
    })

    console.log("Pedido creado:", resultado)
    return resultado
  } catch (error) {
    console.error("Error al crear pedido:", error)
  }
}

// 6. Obtener pedidos del usuario (endpoint autenticado)
async function getPedidos() {
  try {
    const pedidos = await apiRequest("/mis-pedidos")
    console.log("Pedidos del usuario:", pedidos)
    return pedidos
  } catch (error) {
    console.error("Error al obtener pedidos:", error)
  }
}

// 7. Añadir producto a favoritos (endpoint autenticado)
async function addFavorito(productoId) {
  try {
    const resultado = await apiRequest(`/favoritos/${productoId}`, {
      method: "POST",
    })
    console.log("Producto añadido a favoritos:", resultado)
    return resultado
  } catch (error) {
    console.error("Error al añadir favorito:", error)
  }
}

// Ejecutar ejemplos
async function ejecutarEjemplos() {
  console.log("=== EJEMPLOS DE USO DE LA API DE NATURAPISCIS ===")

  // Ejemplos públicos
  await getCategorias()
  await buscarProductos("trucha")

  // Ejemplos autenticados
  await getPerfil()
  await getCarrito()
  await getPedidos()
  await addFavorito(4)

  console.log("=== FIN DE LOS EJEMPLOS ===")
}

ejecutarEjemplos()
