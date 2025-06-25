"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Search, Plus, Trash2, Edit, Eye } from "lucide-react";

import ProductCard from "../components/ProductCard";

const Inventario = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("todos");
  const [statusFilter, setStatusFilter] = useState("todos");
  const [sortBy, setSortBy] = useState("nombre-asc");
  const [viewMode, setViewMode] = useState("grid");

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    precio: 0,
    stock: 0,
    categoria_id: "",
    imagen: ""
  });

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:3001/api/mis-productos");
      setProductos(res.data);
    } catch (error) {
      console.error("Error cargando productos:", error);
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setIsEditing(false);
    setFormData({
      nombre: "",
      descripcion: "",
      precio: 0,
      stock: 0,
      categoria_id: "",
      imagen: ""
    });
    setIsFormModalOpen(true);
  };

  const handleEditProduct = (producto) => {
    setIsEditing(true);
    setCurrentProduct(producto);
    setFormData({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock,
      categoria_id: producto.categoria_id,
      imagen: producto.imagen || ""
    });
    setIsFormModalOpen(true);
  };

  const handleDeleteProduct = (producto) => {
    setCurrentProduct(producto);
    setIsDeleteModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:3001/api/mis-productos/${currentProduct.id}`, formData);
        setProductos((prev) =>
          prev.map((p) => (p.id === currentProduct.id ? { ...p, ...formData } : p))
        );
      } else {
        const res = await axios.post("http://localhost:3001/api/mis-productos", formData);
        setProductos((prev) => [...prev, res.data.producto]);
      }

      setIsFormModalOpen(false);
      setCurrentProduct(null);
    } catch (error) {
      console.error("Error al guardar producto:", error);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await axios.delete(`http://localhost:3001/api/mis-productos/${currentProduct.id}`);
      setProductos((prev) => prev.filter((p) => p.id !== currentProduct.id));
      setIsDeleteModalOpen(false);
      setCurrentProduct(null);
    } catch (error) {
      console.error("Error eliminando producto:", error);
    }
  };

  const filteredProductos = productos.filter((producto) => {
    if (categoryFilter !== "todos" && producto.categoria !== categoryFilter) return false;
    if (statusFilter !== "todos" && (producto.stock <= 0 ? "Agotado" : (producto.stock < 10 ? "Bajo stock" : "Disponible")) !== statusFilter) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        producto.nombre.toLowerCase().includes(query) ||
        producto.descripcion?.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const sortedProductos = [...filteredProductos].sort((a, b) => {
    if (sortBy === "nombre-asc") return a.nombre.localeCompare(b.nombre);
    if (sortBy === "nombre-desc") return b.nombre.localeCompare(a.nombre);
    if (sortBy === "precio-asc") return a.precio - b.precio;
    if (sortBy === "precio-desc") return b.precio - a.precio;
    if (sortBy === "stock-asc") return a.stock - b.stock;
    if (sortBy === "stock-desc") return b.stock - a.stock;
    return 0;
  });

  return (
    <>
      <div className="flex h-screen bg-gray-100">
        <div className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto">

            {/* Header */}
            <div className="flex justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Inventario de Productos</h1>
                <p className="mt-1 text-sm text-gray-500">Gestiona tu catálogo de productos acuícolas</p>
              </div>
              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={openCreateModal}
                  className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Nuevo Producto
                </motion.button>
              </div>
            </div>

            {/* Filtros */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Buscar productos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border-gray-300 rounded-md leading-5 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>

                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="todos">Todas las categorías</option>
                  <option value="Pescados">Pescados</option>
                  <option value="Mariscos">Mariscos</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="todos">Todos los estados</option>
                  <option value="Disponible">Disponible</option>
                  <option value="Bajo stock">Bajo stock</option>
                  <option value="Agotado">Agotado</option>
                </select>
              </div>
            </div>

            {/* Lista de productos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProductos.map((producto) => (
                <ProductCard
                  key={producto.id}
                  producto={producto}
                  onEdit={handleEditProduct}
                  onDelete={handleDeleteProduct}
                />
              ))}
            </div>

          </div>
        </div>

        {/* Modales */}

        {/* Modal Crear/Editar */}
        {isFormModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="bg-white rounded-lg shadow-lg p-6 w-[400px]">
              <h2 className="text-lg font-semibold mb-4">{isEditing ? "Editar Producto" : "Crear Nuevo Producto"}</h2>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleFormChange}
                  placeholder="Nombre"
                  required
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-blue-500 sm:text-sm"
                />
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleFormChange}
                  placeholder="Descripción"
                  rows="2"
                  required
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-blue-500 sm:text-sm"
                />
                <input
                  type="number"
                  name="precio"
                  value={formData.precio}
                  onChange={handleFormChange}
                  placeholder="Precio"
                  step="0.01"
                  min="0"
                  required
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-blue-500 sm:text-sm"
                />
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleFormChange}
                  placeholder="Stock (kg)"
                  min="0"
                  required
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-blue-500 sm:text-sm"
                />
                <select
                  name="categoria_id"
                  value={formData.categoria_id}
                  onChange={handleFormChange}
                  required
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="">Seleccionar Categoría</option>
                  <option value="1">Pescados</option>
                  <option value="2">Mariscos</option>
                </select>
                <input
                  type="text"
                  name="imagen"
                  value={formData.imagen}
                  onChange={handleFormChange}
                  placeholder="URL Imagen"
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-blue-500 sm:text-sm"
                />

                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsFormModalOpen(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md"
                  >
                    {isEditing ? "Guardar Cambios" : "Crear"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {/* Modal Confirmar Eliminación */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="bg-white rounded-lg shadow-lg p-6 w-[300px]">
              <h2 className="text-lg font-semibold mb-4">¿Eliminar Producto?</h2>
              <p className="text-sm mb-6">Esta acción no se puede deshacer.</p>
              <div className="flex justify-end gap-2">
                <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md">Cancelar</button>
                <button onClick={handleDeleteConfirm} className="px-4 py-2 bg-red-600 text-white rounded-md">Eliminar</button>
              </div>
            </motion.div>
          </div>
        )}

      </div>
    </>
  );
};

export default Inventario;
