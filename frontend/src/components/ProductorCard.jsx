"use client"
import { motion } from "framer-motion"
import { MapPin, Award, Calendar, ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"

const ProductorCard = ({ productor }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={productor.imagen_portada || "/placeholder.svg?height=200&width=400"}
          alt={`Chaco de ${productor.nombre}`}
          className="w-full h-full object-cover"
        />
        {productor.verificado && (
          <div className="absolute top-3 right-3 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center">
            <Award size={14} className="mr-1" />
            Verificado
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-center mb-2">
          <img
            src={productor.foto_perfil || "/placeholder.svg?height=40&width=40"}
            alt={productor.nombre}
            className="w-12 h-12 rounded-full border-2 border-blue-500 mr-3"
          />
          <div>
            <h3 className="text-lg font-bold text-gray-800">{productor.nombre}</h3>
            <div className="flex items-center text-gray-600 text-sm">
              <MapPin size={14} className="mr-1" />
              <span>{productor.ubicacion || "Ubicación no especificada"}</span>
            </div>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {productor.descripcion_chaco || "Este productor aún no ha añadido una descripción de su chaco."}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {productor.certificaciones && productor.certificaciones.length > 0 ? (
            productor.certificaciones.slice(0, 2).map((cert, index) => (
              <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full flex items-center">
                <Award size={12} className="mr-1" />
                {cert.nombre}
              </span>
            ))
          ) : (
            <span className="text-gray-500 text-xs">Sin certificaciones</span>
          )}
          {productor.certificaciones && productor.certificaciones.length > 2 && (
            <span className="text-blue-600 text-xs">+{productor.certificaciones.length - 2} más</span>
          )}
        </div>

        {productor.dias_venta && productor.dias_venta.length > 0 && (
          <div className="flex items-center text-sm text-gray-600 mb-4">
            <Calendar size={14} className="mr-1" />
            <span>
              Venta:{" "}
              {productor.dias_venta
                .slice(0, 2)
                .map((dia) => dia.dia)
                .join(", ")}
              {productor.dias_venta.length > 2 && "..."}
            </span>
          </div>
        )}

        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-700 mr-2">{productor.total_productos || 0} productos</span>
            {productor.vende_cocinado && (
              <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">Vende cocinado</span>
            )}
          </div>
          <Link
           to={`/dashboard/productor/${productor.id}`}
           className="flex items-center text-blue-600 hover:text-blue-800 transition-colors font-medium text-sm"
          >
           Ver perfil
          <ChevronRight size={16} className="ml-1" />
          </Link>

          
        </div>
      </div>
    </motion.div>
  )
}

export default ProductorCard
