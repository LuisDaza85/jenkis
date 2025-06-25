"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  ClipboardList,
  Search,
  Filter,
  ChevronDown,
  ChevronRight,
  Package,
  Truck,
  CheckCircle,
  Clock,
  Calendar,
  Download,
  Eye,
  MessageSquare,
} from "lucide-react"
import axios from "axios";

const MisPedidos = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("todos")
  const [dateFilter, setDateFilter] = useState("todos")
  const [expandedOrder, setExpandedOrder] = useState(null)

  
 useEffect(() => {
  const fetchPedidos = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/pedidos/recientes", {
        withCredentials: true, // importante si usas cookies/JWT en sesión
      });

      // Puedes ajustar la estructura según lo que devuelve tu backend
      const pedidosConItems = res.data.map(pedido => ({
        id: `PED-${pedido.id}`, // puedes mantener el formato que ya usas
        date: new Date(pedido.date).toLocaleDateString("es-BO"),
        status: pedido.status,
        total: parseFloat(pedido.total),
        items: Array(pedido.items).fill({
          id: 0,
          name: "Producto",
          quantity: 1,
          price: 0,
          image: "/placeholder.svg",
        }), // debes reemplazar esto con los ítems reales si hay endpoint
        shipping: {
          method: "Entrega a domicilio",
          address: "Dirección pendiente",
          cost: 5.0,
        },
        payment: {
          method: "Pendiente",
          status: pedido.status === "Entregado" ? "Pagado" : "Pendiente",
        },
        timeline: [
          { status: "Pedido recibido", date: pedido.date },
          { status: pedido.status, date: pedido.date },
        ],
      }));

      setOrders(pedidosConItems);
    } catch (error) {
      console.error("Error al obtener pedidos:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchPedidos();
}, []);

  // Filtrar pedidos
  const filteredOrders = orders.filter((order) => {
    // Filtro por estado
    if (statusFilter !== "todos" && order.status !== statusFilter) {
      return false
    }

    // Filtro por fecha (simplificado)
    if (dateFilter === "ultimo-mes" && !order.date.includes("04/2023")) {
      return false
    }

    // Búsqueda
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        order.id.toLowerCase().includes(query) || order.items.some((item) => item.name.toLowerCase().includes(query))
      )
    }

    return true
  })

  // Animaciones
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  // Obtener el ícono según el estado
  const getStatusIcon = (status) => {
    switch (status) {
      case "Entregado":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "En camino":
        return <Truck className="h-5 w-5 text-blue-500" />
      case "En preparación":
        return <Package className="h-5 w-5 text-purple-500" />
      case "Pendiente":
        return <Clock className="h-5 w-5 text-yellow-500" />
      default:
        return <ClipboardList className="h-5 w-5 text-gray-500" />
    }
  }

  // Obtener el color según el estado
  const getStatusColor = (status) => {
    switch (status) {
      case "Entregado":
        return "bg-green-100 text-green-800"
      case "En camino":
        return "bg-blue-100 text-blue-800"
      case "En preparación":
        return "bg-purple-100 text-purple-800"
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <motion.div className="p-6 h-full overflow-auto" initial="hidden" animate="visible" variants={containerVariants}>
      <motion.div variants={itemVariants} className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Mis Pedidos</h1>
          <p className="text-gray-600">Historial y seguimiento de tus compras</p>
        </div>
        <div className="flex space-x-2">
          <motion.button
            className="p-2 bg-white border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={18} />
          </motion.button>
        </div>
      </motion.div>

      {/* Filtros y búsqueda */}
      <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            {/* Buscador */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Buscar pedidos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filtro por estado */}
            <div className="relative">
              <label htmlFor="statusFilter" className="block text-sm font-medium text-gray-700 mb-1">
                Estado
              </label>
              <div className="relative">
                <select
                  id="statusFilter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  <option value="todos">Todos los estados</option>
                  <option value="Pendiente">Pendiente</option>
                  <option value="En preparación">En preparación</option>
                  <option value="En camino">En camino</option>
                  <option value="Entregado">Entregado</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Filtro por fecha */}
            <div className="relative">
              <label htmlFor="dateFilter" className="block text-sm font-medium text-gray-700 mb-1">
                Fecha
              </label>
              <div className="relative">
                <select
                  id="dateFilter"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  <option value="todos">Todas las fechas</option>
                  <option value="ultimo-mes">Último mes</option>
                  <option value="ultimos-3-meses">Últimos 3 meses</option>
                  <option value="ultimo-anio">Último año</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <Calendar className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none">
              <Filter className="h-4 w-4 mr-2" />
              Más filtros
            </button>
          </div>
        </div>
      </motion.div>

      {/* Lista de pedidos */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm h-24 animate-pulse">
              <div className="p-4 h-full flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-32"></div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                  <div className="h-6 bg-gray-200 rounded w-16"></div>
                  <div className="h-6 w-6 bg-gray-200 rounded-full"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {filteredOrders.length > 0 ? (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <motion.div
                  key={order.id}
                  className="bg-white rounded-lg shadow-sm overflow-hidden"
                  variants={itemVariants}
                >
                  <div
                    className="p-4 cursor-pointer hover:bg-gray-50"
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-blue-100 rounded-full">
                          <ClipboardList className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">{order.id}</h3>
                          <p className="text-sm text-gray-500">
                            {order.date} • {order.items.length} productos
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                          <div className="flex items-center">
                            {getStatusIcon(order.status)}
                            <span className="ml-1">{order.status}</span>
                          </div>
                        </span>
                        <span className="font-medium">Bs{order.total.toFixed(2)}</span>
                        <motion.div animate={{ rotate: expandedOrder === order.id ? 90 : 0 }}>
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {expandedOrder === order.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-gray-200 px-4 py-5"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Productos */}
                        <div className="md:col-span-2">
                          <h4 className="text-lg font-medium text-gray-900 mb-4">Productos</h4>
                          <div className="space-y-4">
                            {order.items.map((item) => (
                              <div key={item.id} className="flex items-center">
                                <img
                                  src={item.image || "/placeholder.svg"}
                                  alt={item.name}
                                  className="w-16 h-16 object-cover rounded-md"
                                />
                                <div className="ml-4 flex-1">
                                  <h5 className="text-sm font-medium text-gray-900">{item.name}</h5>
                                  <p className="text-sm text-gray-500">
                                    {item.quantity} x Bs{item.price.toFixed(2)}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm font-medium text-gray-900">
                                    Bs{(item.quantity * item.price).toFixed(2)}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Línea de tiempo */}
                          <h4 className="text-lg font-medium text-gray-900 mt-8 mb-4">Seguimiento</h4>
                          <div className="relative">
                            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                            <div className="space-y-6">
                              {order.timeline.map((event, index) => (
                                <div key={index} className="flex items-start">
                                  <div
                                    className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full ${
                                      index === 0
                                        ? "bg-blue-600 text-white"
                                        : index === order.timeline.length - 1
                                          ? "bg-green-600 text-white"
                                          : "bg-white border-2 border-blue-600 text-blue-600"
                                    }`}
                                  >
                                    {index === 0 ? (
                                      <ClipboardList className="h-4 w-4" />
                                    ) : index === order.timeline.length - 1 && event.status === "Entregado" ? (
                                      <CheckCircle className="h-4 w-4" />
                                    ) : event.status === "En camino" ? (
                                      <Truck className="h-4 w-4" />
                                    ) : event.status === "En preparación" ? (
                                      <Package className="h-4 w-4" />
                                    ) : (
                                      <Clock className="h-4 w-4" />
                                    )}
                                  </div>
                                  <div className="ml-4">
                                    <h5 className="text-sm font-medium text-gray-900">{event.status}</h5>
                                    <p className="text-xs text-gray-500">{event.date}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Resumen */}
                        <div>
                          <h4 className="text-lg font-medium text-gray-900 mb-4">Resumen</h4>
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Subtotal</span>
                                <span className="text-sm font-medium">
                                  Bs{(order.total - order.shipping.cost).toFixed(2)}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Envío</span>
                                <span className="text-sm font-medium">Bs{order.shipping.cost.toFixed(2)}</span>
                              </div>
                              <div className="border-t border-gray-200 pt-3 mt-3">
                                <div className="flex justify-between">
                                  <span className="text-sm font-bold">Total</span>
                                  <span className="text-sm font-bold">Bs{order.total.toFixed(2)}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <h4 className="text-lg font-medium text-gray-900 mt-6 mb-4">Información de envío</h4>
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="space-y-3">
                              <div>
                                <span className="text-sm text-gray-600 block">Método:</span>
                                <span className="text-sm font-medium">{order.shipping.method}</span>
                              </div>
                              <div>
                                <span className="text-sm text-gray-600 block">Dirección:</span>
                                <span className="text-sm font-medium">{order.shipping.address}</span>
                              </div>
                            </div>
                          </div>

                          <h4 className="text-lg font-medium text-gray-900 mt-6 mb-4">Información de pago</h4>
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="space-y-3">
                              <div>
                                <span className="text-sm text-gray-600 block">Método:</span>
                                <span className="text-sm font-medium">{order.payment.method}</span>
                              </div>
                              <div>
                                <span className="text-sm text-gray-600 block">Estado:</span>
                                <span
                                  className={`text-sm font-medium ${
                                    order.payment.status === "Pagado" ? "text-green-600" : "text-yellow-600"
                                  }`}
                                >
                                  {order.payment.status}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-6 space-y-3">
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center"
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Descargar factura
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="w-full px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg flex items-center justify-center"
                            >
                              <MessageSquare className="h-4 w-4 mr-2" />
                              Contactar soporte
                            </motion.button>
                            {order.status !== "Entregado" && (
                              <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg flex items-center justify-center"
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                Seguimiento detallado
                              </motion.button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <div className="mx-auto h-16 w-16 text-gray-400">
                <ClipboardList className="h-full w-full" />
              </div>
              <h3 className="mt-2 text-lg font-medium text-gray-900">No se encontraron pedidos</h3>
              <p className="mt-1 text-sm text-gray-500">No hay pedidos que coincidan con los filtros seleccionados.</p>
              <div className="mt-6">
                <button
                  onClick={() => {
                    setSearchQuery("")
                    setStatusFilter("todos")
                    setDateFilter("todos")
                  }}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                >
                  Limpiar filtros
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </motion.div>
  )
}

export default MisPedidos
