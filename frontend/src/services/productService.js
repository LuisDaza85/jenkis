const API_URL = "http://localhost:3001/api";

export async function obtenerProductos() {
  const res = await fetch(`${API_URL}/productos/buscar`);
  if (!res.ok) throw new Error("Error al obtener productos");
  return await res.json();
}
