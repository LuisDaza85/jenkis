const API_URL = "http://localhost:3001/api";

// Agregar producto al carrito
export async function agregarAlCarrito(producto_id, cantidad = 1) {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/carrito/agregar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ producto_id, cantidad }),
    });

    if (!res.ok) throw new Error("Error al agregar al carrito");
    return await res.json();
  } catch (error) {
    console.error("Error al agregar al carrito:", error);
    throw error;
  }
}

// Obtener carrito actual del usuario
export async function obtenerCarrito() {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/carrito`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error("Error al obtener el carrito");
    return await response.json();
  } catch (error) {
    console.error("Error al obtener el carrito:", error);
    return { items: [] };
  }
}

// Actualizar cantidad en el carrito
export async function actualizarCantidadCarrito(id, cantidad) {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/carrito/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ cantidad }),
    });

    if (!res.ok) throw new Error("Error al actualizar cantidad");
    return await res.json();
  } catch (error) {
    console.error("Error al actualizar cantidad:", error);
    throw error;
  }
}

// Eliminar producto del carrito
export async function eliminarDelCarrito(id) {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/carrito/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) throw new Error("Error al eliminar del carrito");
    return await res.json();
  } catch (error) {
    console.error("Error al eliminar del carrito:", error);
    throw error;
  }
}


// Registrar pedido en la base de datos
export async function crearPedido(pedidoData) {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/pedidos/crear`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(pedidoData),
    });

    if (!res.ok) throw new Error("Error al crear el pedido");
    return await res.json();
  } catch (error) {
    console.error("Error al crear el pedido:", error);
    throw error;
  }
}
// Registrar pedido desde el frontend
export async function registrarPedido(pedidoData) {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/pedidos/crear`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(pedidoData),
    });

    if (!res.ok) throw new Error("Error al registrar pedido");
    return await res.json();
  } catch (error) {
    console.error("Error al registrar el pedido:", error);
    throw error;
  }
}
