"use client"

import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "../api/axiosConfig"
import { MapPin, Fish, Star, Award, ShoppingCart } from "lucide-react"

const PerfilProductor = () => {
  const { id } = useParams()
  const [productor, setProductor] = useState(null)
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resProd, resItems] = await Promise.all([
          axios.get(`/productores/${id}`),
          axios.get(`/productos/productor/${id}`),
        ])
        setProductor(resProd.data)
        setProductos(resItems.data)
      } catch (err) {
        setError("Error al cargar los datos del productor.")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600">{error}</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200">
            <img
              src={productor.foto_perfil || "/placeholder.svg"}
              alt={productor.nombre}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 space-y-2">
            <h1 className="text-2xl font-bold text-gray-800">{productor.nombre}</h1>
            <p className="text-sm text-gray-600 italic">{productor.nombre_empresa}</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center">
                <MapPin size={16} className="mr-1" />
                {productor.ciudad}
              </div>
              <div className="flex items-center">
                <Award size={16} className="mr-1" />
                {productor.experiencia_anios} años de experiencia
              </div>
              <div className="flex items-center">
                <Fish size={16} className="mr-1" />
                Especialidad: {productor.especialidad}
              </div>
              <div className="flex items-center">
                <Star size={16} className="mr-1 text-yellow-500" />
                Calificación: {productor.rating || "4.5"} ⭐
              </div>
            </div>
            <p className="text-gray-700 mt-2">{productor.descripcion || "Sin descripción disponible."}</p>
          </div>
        </div>
      </div>

      {/* Productos del productor */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Productos disponibles</h2>
        {productos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {productos.map((producto) => (
              <div
                key={producto.id}
                className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition duration-300 bg-gray-50"
              >
                <img
                  src={producto.imagen || "/placeholder.svg"}
                  alt={producto.nombre}
                  className="w-full h-40 object-cover rounded-md mb-3"
                />
                <h3 className="font-bold text-lg text-gray-800">{producto.nombre}</h3>
                <p className="text-sm text-gray-600 mb-2">{producto.descripcion}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-teal-600 font-bold text-lg">${producto.precio}</span>
                  <button className="bg-blue-600 text-white px-3 py-1 rounded-md flex items-center hover:bg-blue-700 transition">
                    <ShoppingCart size={16} className="mr-1" />
                    Añadir
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">Este productor aún no ha publicado productos.</p>
        )}
      </div>
    </div>
  )
}

export default PerfilProductor
