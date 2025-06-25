"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronDown,
  Package,
  Truck,
  Calendar,
  DollarSign,
  User,
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
} from "lucide-react"

const PedidoItem = ({ pedido, onConfirmar }) => {

  const [expanded, setExpanded] = useState(false)

  // Determinar el color del estado
  const getStatusColor = (status) => {
    switch (status) {
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800"
      case "Confirmado":
        return "bg-blue-100 text-blue-800"
      case "En preparación":
        return "bg-purple-100 text-purple-800"
      case "En camino":
        return "bg-indigo-100 text-indigo-800"
      case "Entregado":
        return "bg-green-100 text-green-800"
      case "Cancelado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  // Determinar el ícono del estado
  const getStatusIcon = (status) => {
    switch (status) {
      case "Pendiente":
        return Clock
      case "Confirmado":
        return CheckCircle
      case "En preparación":
        return Package
      case "En camino":
        return Truck
      case "Entregado":
        return CheckCircle
      case "Cancelado":
        return XCircle
      default:
        return AlertCircle
    }
  }

  const StatusIcon = getStatusIcon(pedido.estado)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-4"
    >
      {/* Cabecera del pedido */}
      <div className="p-4 cursor-pointer hover:bg-gray-50" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Package className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">Pedido #{pedido.numero}</h3>
              <p className="text-sm text-gray-500">
                {pedido.fecha} • {pedido.items.length} productos
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(pedido.estado)}`}>
              <div className="flex items-center">
                <StatusIcon className="h-4 w-4 mr-1" />
                {pedido.estado}
              </div>
            </div>
            <span className="text-lg font-bold text-gray-900">${pedido.total.toFixed(2)}</span>
            <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown className="h-5 w-5 text-gray-500" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Detalles del pedido (expandible) */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200"
          >
            <div className="p-4 bg-gray-50">
              {/* Información del cliente */}
              <div className="mb-4 p-3 bg-white rounded-lg border border-gray-200">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Información del cliente</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center">
                    <User className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">{pedido.cliente.nombre}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">{pedido.cliente.direccion}</span>
                  </div>
                </div>
              </div>

              {/* Productos del pedido */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Productos</h4>
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th
                          scope="col"
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Producto
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Cantidad
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Precio
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Subtotal
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {pedido.items.map((item, index) => (
                        <motion.tr
                          key={index}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="h-10 w-10 flex-shrink-0">
                                <img
                                  className="h-10 w-10 rounded-md object-cover"
                                  src={item.imagen || "/placeholder.svg"}
                                  alt={item.nombre}
                                />
                              </div>
                              <div className="ml-3">
                                <div className="text-sm font-medium text-gray-900">{item.nombre}</div>
                                <div className="text-xs text-gray-500">{item.tipo}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-center">
                            <span className="px-2 py-1 text-sm bg-gray-100 rounded-md">{item.cantidad} kg</span>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-right text-sm text-gray-500">
                            ${item.precio.toFixed(2)}/kg
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium text-gray-900">
                            ${(item.precio * item.cantidad).toFixed(2)}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Resumen del pedido */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Fechas */}
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center mb-1">
                    <Calendar className="h-4 w-4 text-blue-500 mr-2" />
                    <h4 className="text-sm font-medium text-gray-700">Fechas</h4>
                  </div>
                  <div className="text-xs text-gray-600 space-y-1 mt-2">
                    <div className="flex justify-between">
                      <span>Pedido:</span>
                      <span>{pedido.fecha}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Entrega estimada:</span>
                      <span>{pedido.fechaEntrega}</span>
                    </div>
                  </div>
                </div>

                {/* Envío */}
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center mb-1">
                    <Truck className="h-4 w-4 text-blue-500 mr-2" />
                    <h4 className="text-sm font-medium text-gray-700">Envío</h4>
                  </div>
                  <div className="text-xs text-gray-600 space-y-1 mt-2">
                    <div className="flex justify-between">
                      <span>Método:</span>
                      <span>{pedido.envio.metodo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Costo:</span>
                      <span>${pedido.envio.costo.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Pago */}
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center mb-1">
                    <DollarSign className="h-4 w-4 text-blue-500 mr-2" />
                    <h4 className="text-sm font-medium text-gray-700">Pago</h4>
                  </div>
                  <div className="text-xs text-gray-600 space-y-1 mt-2">
                    <div className="flex justify-between">
                      <span>Método:</span>
                      <span>{pedido.pago.metodo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estado:</span>
                      <span className={pedido.pago.estado === "Pagado" ? "text-green-600" : "text-yellow-600"}>
                        {pedido.pago.estado}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Acciones */}
              <div className="mt-4 flex justify-end space-x-3">
                {pedido.estado === "Pendiente" && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-red-50 text-red-600 rounded-md text-sm font-medium hover:bg-red-100"
                    >
                      <XCircle className="h-4 w-4 inline mr-1" />
                       Rechazar pedido
                    </motion.button>
                    <motion.button
                     whileHover={{ scale: 1.05 }}
                     whileTap={{ scale: 0.95 }}
                     onClick={() => onConfirmar(pedido.id, "Confirmado")}
                     className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
                    >
                     <CheckCircle className="h-4 w-4 inline mr-1" />
                       Aceptar pedido
                    </motion.button>

                  </>
                )}
                {pedido.estado === "Confirmado" && (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => onConfirmar(pedido.id, "En preparación")}
    className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
  >
    <Package className="h-4 w-4 inline mr-1" />
    Marcar en preparación
  </motion.button>
)}

                {pedido.estado === "En preparación" && (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => onConfirmar(pedido.id, "En camino")}
    className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
  >
    <Truck className="h-4 w-4 inline mr-1" />
    Marcar en camino
  </motion.button>
)}

                {pedido.estado === "En camino" && (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => onConfirmar(pedido.id, "Entregado")}
    className="px-4 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700"
  >
    <CheckCircle className="h-4 w-4 inline mr-1" />
    Marcar como entregado
  </motion.button>
)}

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default PedidoItem
