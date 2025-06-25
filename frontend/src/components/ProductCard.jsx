"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import {
  Edit,
  Trash2,
  Eye,
  ShoppingBag,
  AlertTriangle,
  BarChart2,
  Tag,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react"

const ProductCard = ({ producto, onEdit, onDelete, onView }) => {
  const [expanded, setExpanded] = useState(false)

  const getStatusColor = (estado) => {
    switch (estado) {
      case "Disponible":
        return "bg-green-100 text-green-800"
      case "Bajo stock":
        return "bg-yellow-100 text-yellow-800"
      case "Agotado":
        return "bg-red-100 text-red-800"
      case "Próximamente":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const stockPercentage = producto.stock > 0 ? Math.min((producto.stock / producto.stockMaximo) * 100, 100) : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
    >
      {/* Imagen */}
      <div className="relative">
        <img src={producto.imagen || "/placeholder.svg"} alt={producto.nombre} className="w-full h-48 object-cover" />
        <div className="absolute top-2 right-2 flex space-x-1">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => onView(producto)} className="p-1.5 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white">
            <Eye className="h-4 w-4 text-gray-700" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => onEdit(producto)} className="p-1.5 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white">
            <Edit className="h-4 w-4 text-gray-700" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => onDelete(producto)} className="p-1.5 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white">
            <Trash2 className="h-4 w-4 text-gray-700" />
          </motion.button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(producto.estado)}`}>
            {producto.estado}
          </span>
        </div>
      </div>

      {/* Info principal */}
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{producto.nombre}</h3>
          <span className="text-lg font-bold text-gray-900">
            Bs{Number(producto.precio).toFixed(2)}/kg
          </span>
        </div>

        <p className="mt-1 text-sm text-gray-500 line-clamp-2">{producto.descripcion}</p>

        <div className="mt-3 flex items-center text-xs text-gray-500">
          <Tag className="h-3 w-3 mr-1" />
          <span>{producto.categoria}</span>
          <span className="mx-2">•</span>
          <Clock className="h-3 w-3 mr-1" />
          <span>Actualizado: {producto.ultimaActualizacion}</span>
        </div>

        {/* Barra de stock */}
        <div className="mt-3">
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="font-medium text-gray-700">Stock disponible</span>
            <span className={producto.stock === 0 ? "text-red-600 font-medium" : "text-gray-600"}>
              {producto.stock} / {producto.stockMaximo} kg
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${stockPercentage}%` }}
              transition={{ duration: 1 }}
              className={`h-full ${stockPercentage > 60 ? "bg-green-500" : stockPercentage > 25 ? "bg-yellow-500" : "bg-red-500"}`}
            />
          </div>
        </div>

        {/* Estadísticas */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="bg-gray-50 p-2 rounded-md">
            <div className="flex items-center">
              <ShoppingBag className="h-4 w-4 text-blue-500 mr-1" />
              <span className="text-xs font-medium text-gray-700">Ventas</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">{producto.ventas} kg</p>
          </div>
          <div className="bg-gray-50 p-2 rounded-md">
            <div className="flex items-center">
              <BarChart2 className="h-4 w-4 text-blue-500 mr-1" />
              <span className="text-xs font-medium text-gray-700">Ingresos</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">
              Bs{Number(producto.ingresos).toFixed(2)}
            </p>
          </div>
        </div>

        {/* Botón expandir */}
        <button onClick={() => setExpanded(!expanded)} className="mt-3 w-full flex items-center justify-center text-sm text-blue-600 hover:text-blue-800 py-1">
          {expanded ? (
            <>
              <ChevronUp className="h-4 w-4 mr-1" />
              Menos detalles
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4 mr-1" />
              Más detalles
            </>
          )}
        </button>
      </div>

      {/* Sección expandible */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden bg-gray-50 border-t border-gray-100"
      >
        <div className="p-4 space-y-3">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-1">Detalles del producto</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">Tipo:</span>
                <span className="font-medium">{producto.tipo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Origen:</span>
                <span className="font-medium">{producto.origen}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tamaño:</span>
                <span className="font-medium">{producto.tamano}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cosecha:</span>
                <span className="font-medium">{producto.fechaCosecha}</span>
              </div>
            </div>
          </div>

          {producto.stock < producto.stockMinimo && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-2 flex items-start">
              <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
              <p className="text-xs text-yellow-700">
                El stock está por debajo del mínimo recomendado ({producto.stockMinimo} kg).
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProductCard
