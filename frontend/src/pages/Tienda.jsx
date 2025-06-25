"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Search, Filter, ChevronDown } from "lucide-react"
import ProductorCard from "../components/ProductorCard"
import axios from "axios";

const Tienda = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [showFilters, setShowFilters] = useState(false)
  const [productores, setProductores] = useState([])
  const [loading, setLoading] = useState(true)

  const categories = ["Todos", "Pescados", "Mariscos", "Algas", "Procesados", "Orgánicos"]

  // Cargar productores al montar el componente
  useEffect(() => {
    // Aquí iría la llamada a la API para obtener los productores
    // Por ahora usamos datos de ejemplo
    const fetchProductores = async () => {
      try {
        const response = await axios.get("http://localhost:3001/api/productores");
        console.log("Respuesta de la API de productores:", response.data);
        const data = Array.isArray(response.data.productores) 
          ? response.data.productores 
          : Array.isArray(response.data) 
            ? response.data 
            : [];
        console.log("Productores extraídos:", data);
        setProductores(data);
      } catch (error) {
        console.error("Error al cargar productores:", error);
      } finally {
        setLoading(false);
      }
    };



    fetchProductores()
  }, [])

  const filteredProductores = productores.filter((productor) => {
    const matchesSearch =
      productor.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (productor.ubicacion && productor.ubicacion.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (productor.descripcion_chaco && productor.descripcion_chaco.toLowerCase().includes(searchTerm.toLowerCase()))

    // Para el filtro por categoría, necesitaríamos tener la información de qué categorías maneja cada productor
    // Por ahora, si se selecciona una categoría específica, mostramos todos los productores
    const matchesCategory = selectedCategory === "Todos"

    return matchesSearch && matchesCategory
  })

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div
        variants={item}
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Productores</h1>
          <p className="text-gray-600">Descubre productores locales de acuicultura sostenible</p>
        </div>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Buscar productores..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div variants={item} className="bg-white rounded-xl shadow-md p-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Filter size={18} className="text-blue-600" />
            <span className="font-medium text-gray-700">Filtros</span>
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className="text-blue-600 flex items-center text-sm">
            {showFilters ? "Ocultar" : "Mostrar"}
            <ChevronDown
              size={16}
              className={`ml-1 transform transition-transform ${showFilters ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 pt-4 border-t border-gray-200"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-blue-100 text-blue-700 border-2 border-blue-500"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="verificados"
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="verificados" className="ml-2 text-sm text-gray-700">
                  Solo verificados
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="venta_cocinado"
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="venta_cocinado" className="ml-2 text-sm text-gray-700">
                  Venden comida cocinada
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="certificados"
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="certificados" className="ml-2 text-sm text-gray-700">
                  Con certificaciones
                </label>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Productores Grid */}
      <motion.div variants={item}>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden h-80 animate-pulse">
                <div className="h-48 bg-gray-200"></div>
                <div className="p-5 space-y-3">
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full bg-gray-200 mr-3"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-32"></div>
                      <div className="h-3 bg-gray-200 rounded w-24"></div>
                    </div>
                  </div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredProductores.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProductores.map((productor) => (
              <ProductorCard key={productor.id} productor={productor} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-gray-600">No se encontraron productores que coincidan con tu búsqueda.</p>
            <button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("Todos")
              }}
              className="mt-4 text-blue-600 font-medium"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default Tienda
