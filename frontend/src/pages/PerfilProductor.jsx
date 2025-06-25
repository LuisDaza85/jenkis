"use client"

import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { motion } from "framer-motion"
import PerfilProductorDetalle from "../components/PerfilProductorDetalle"

const PerfilProductor = () => {
  const { id } = useParams()
  const [productor, setProductor] = useState(null)
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);

      // Obtener datos reales del productor
      const resProductor = await fetch(`http://localhost:3001/api/productores/${id}`);
      const productorData = await resProductor.json();

      // Obtener productos reales del productor
      const resProductos = await fetch(`http://localhost:3001/api/productores/${id}/productos`);
      const productosData = await resProductos.json();

      setProductor(productorData);
      setProductos(productosData);
    } catch (error) {
      console.error("Error al cargar datos del productor:", error);
      setError("No se pudo cargar la información del productor. Por favor, inténtalo de nuevo más tarde.");
    } finally {
      setLoading(false);
    }
  };

  if (id) {
    fetchData();
  }
}, [id]);


  if (loading) {
    return (
      <div className="animate-pulse space-y-8">
        <div className="h-64 bg-gray-200 rounded-xl"></div>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3 space-y-6">
            <div className="h-20 bg-gray-200 rounded-lg"></div>
            <div className="h-40 bg-gray-200 rounded-lg"></div>
            <div className="h-60 bg-gray-200 rounded-lg"></div>
          </div>
          <div className="md:w-2/3">
            <div className="h-12 bg-gray-200 rounded-lg mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-6 text-center">
        <h2 className="text-xl font-bold mb-2">Error</h2>
        <p>{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          Reintentar
        </button>
      </div>
    )
  }

  if (!productor) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-xl p-6 text-center">
        <h2 className="text-xl font-bold mb-2">Productor no encontrado</h2>
        <p>No se pudo encontrar información para el productor solicitado.</p>
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <PerfilProductorDetalle productor={productor} productos={productos} />
    </motion.div>
  )
}

export default PerfilProductor
