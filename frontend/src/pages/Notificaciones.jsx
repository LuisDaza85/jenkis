"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, CheckCircle, AlertTriangle, Info, Clock, Settings, Trash2, RefreshCw, ChevronRight } from "lucide-react"

const Notificaciones = () => {
  // Estado para filtros
  const [activeFilter, setActiveFilter] = useState("all")
  const [showSettings, setShowSettings] = useState(false)

  // Datos de ejemplo para notificaciones
  const notificacionesEjemplo = [
    {
      id: 1,
      tipo: "alerta",
      titulo: "Nivel de oxígeno bajo",
      mensaje: "El estanque #3 ha registrado niveles de oxígeno por debajo del umbral recomendado.",
      tiempo: "10 minutos",
      leido: false,
      icono: AlertTriangle,
      color: "text-amber-500",
      bgColor: "bg-amber-50",
    },
    {
      id: 2,
      tipo: "info",
      titulo: "Nuevo pedido recibido",
      mensaje: "Has recibido un nuevo pedido de Restaurante El Pescador por 15kg de tilapia.",
      tiempo: "30 minutos",
      leido: false,
      icono: Info,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      id: 3,
      tipo: "success",
      titulo: "Envío completado",
      mensaje: "El pedido #1234 ha sido entregado exitosamente al cliente.",
      tiempo: "2 horas",
      leido: true,
      icono: CheckCircle,
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      id: 4,
      tipo: "alerta",
      titulo: "Temperatura elevada",
      mensaje: "El estanque #1 ha registrado un aumento de temperatura por encima del rango óptimo.",
      tiempo: "3 horas",
      leido: true,
      icono: AlertTriangle,
      color: "text-amber-500",
      bgColor: "bg-amber-50",
    },
    {
      id: 5,
      tipo: "info",
      titulo: "Mantenimiento programado",
      mensaje: "Se ha programado un mantenimiento para el sistema de filtración el día 15/11/2023.",
      tiempo: "5 horas",
      leido: true,
      icono: Clock,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      id: 6,
      tipo: "success",
      titulo: "Actualización completada",
      mensaje: "La actualización del sistema de monitoreo se ha completado correctamente.",
      tiempo: "1 día",
      leido: true,
      icono: CheckCircle,
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      id: 7,
      tipo: "info",
      titulo: "Nuevo cliente registrado",
      mensaje: "Supermercados del Norte se ha registrado como nuevo cliente en la plataforma.",
      tiempo: "1 día",
      leido: true,
      icono: Info,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
  ]

  // Filtrar notificaciones
  const filteredNotifications = notificacionesEjemplo.filter((notif) => {
    if (activeFilter === "all") return true
    if (activeFilter === "unread") return !notif.leido
    return notif.tipo === activeFilter
  })

  // Animaciones
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  // Marcar como leída
  const markAsRead = (id) => {
    // Aquí iría la lógica para marcar como leída
    console.log("Marcar como leída:", id)
  }

  // Eliminar notificación
  const deleteNotification = (id) => {
    // Aquí iría la lógica para eliminar
    console.log("Eliminar notificación:", id)
  }

  return (
    <motion.div className="p-6 h-full overflow-auto" initial="hidden" animate="visible" variants={containerVariants}>
      <motion.div variants={itemVariants} className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Notificaciones</h1>
          <p className="text-gray-600">Mantente al día con alertas y actualizaciones importantes</p>
        </div>
        <div className="flex space-x-2">
          <motion.button
            className="p-2 bg-white border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSettings(!showSettings)}
          >
            <Settings size={18} />
          </motion.button>
          <motion.button
            className="p-2 bg-white border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCw size={18} />
          </motion.button>
        </div>
      </motion.div>

      {/* Filtros */}
      <motion.div variants={itemVariants} className="flex overflow-x-auto pb-2 mb-4 gap-2">
        {[
          { id: "all", label: "Todas" },
          { id: "unread", label: "No leídas" },
          { id: "alerta", label: "Alertas" },
          { id: "info", label: "Información" },
          { id: "success", label: "Éxitos" },
        ].map((filter) => (
          <motion.button
            key={filter.id}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
              activeFilter === filter.id
                ? "bg-blue-100 text-blue-700 font-medium"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            onClick={() => setActiveFilter(filter.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Panel de configuración (condicional) */}
      {showSettings && (
        <motion.div
          variants={itemVariants}
          className="bg-white border border-gray-200 rounded-xl p-4 mb-6 shadow-sm"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <h3 className="font-medium text-gray-800 mb-3">Configuración de notificaciones</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { id: "email", label: "Recibir notificaciones por email" },
              { id: "push", label: "Notificaciones push" },
              { id: "alerts", label: "Alertas de sensores" },
              { id: "orders", label: "Nuevos pedidos" },
              { id: "system", label: "Actualizaciones del sistema" },
              { id: "marketing", label: "Información de marketing" },
            ].map((option) => (
              <div key={option.id} className="flex items-center">
                <input
                  type="checkbox"
                  id={option.id}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  defaultChecked={["email", "push", "alerts", "orders"].includes(option.id)}
                />
                <label htmlFor={option.id} className="ml-2 text-sm text-gray-700">
                  {option.label}
                </label>
              </div>
            ))}
          </div>
          <div className="flex justify-end mt-4">
            <motion.button
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowSettings(false)}
            >
              Guardar preferencias
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Lista de notificaciones */}
      <motion.div variants={containerVariants} className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <Bell size={48} className="mb-4 opacity-30" />
            <h3 className="text-lg font-medium mb-2">No hay notificaciones</h3>
            <p>No tienes notificaciones que coincidan con este filtro</p>
          </div>
        ) : (
          filteredNotifications.map((notificacion) => (
            <motion.div
              key={notificacion.id}
              className={`bg-white border ${!notificacion.leido ? "border-l-4 border-l-blue-500" : "border-gray-200"} rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow`}
              variants={itemVariants}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-start">
                <div className={`p-2 ${notificacion.bgColor} rounded-full mr-4`}>
                  <notificacion.icono size={20} className={notificacion.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className={`font-medium ${!notificacion.leido ? "text-gray-900" : "text-gray-700"}`}>
                        {notificacion.titulo}
                      </h3>
                      <p className="text-gray-600 mt-1">{notificacion.mensaje}</p>
                    </div>
                    <div className="flex items-center ml-4">
                      <span className="text-xs text-gray-500 whitespace-nowrap">Hace {notificacion.tiempo}</span>
                      <div className="ml-2 flex">
                        <motion.button
                          className="p-1 text-gray-400 hover:text-gray-600"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => markAsRead(notificacion.id)}
                        >
                          <CheckCircle size={16} />
                        </motion.button>
                        <motion.button
                          className="p-1 text-gray-400 hover:text-gray-600"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => deleteNotification(notificacion.id)}
                        >
                          <Trash2 size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <div className="flex items-center">
                      <Clock size={14} className="text-gray-400 mr-1" />
                      <span className="text-xs text-gray-500">{notificacion.tiempo}</span>
                    </div>
                    <motion.button
                      className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                      whileHover={{ x: 2 }}
                    >
                      Ver detalles
                      <ChevronRight size={14} className="ml-1" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </motion.div>
    </motion.div>
  )
}

export default Notificaciones
