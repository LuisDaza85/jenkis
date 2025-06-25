"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Search,
  Filter,
  Download,
  RefreshCw,
  ChevronDown,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Truck,
  Package,
} from "lucide-react"
import SidebarProductor from "../components/SidebarProductor"
import axios from "axios"
import PedidoItem from "../components/PedidoItem"

const Pedidos = () => {
  const [currentTab, setCurrentTab] = useState("pedidos")
  const [pedidos, setPedidos] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("todos")
  const [dateFilter, setDateFilter] = useState("todos")
  const [sortBy, setSortBy] = useState("fecha-desc")

  // Cargar datos de pedidos
useEffect(() => {
  const fetchPedidos = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:3001/api/pedidos-recibidos");
      const data = Array.isArray(res.data) ? res.data : [];

      const pedidosData = data.map((p) => ({
        id: p.id,
        numero: `PED-${p.id}`,
        fecha: p.fecha_pedido
          ? new Date(p.fecha_pedido).toLocaleDateString("es-ES")
          : "Fecha no disponible",
        fechaEntrega: p.fecha_entrega
          ? new Date(p.fecha_entrega).toLocaleDateString("es-ES")
          : null,
        estado: p.estado || "Desconocido",
        total: Number(p.total) || 0,
        cliente: {
          nombre: p.consumidor || "Cliente desconocido",
          direccion: "No disponible",
        },
        items: [],
        envio: {
          metodo: p.metodo_envio || "Entrega a domicilio",
          costo: 5.0,
        },
        pago: {
          metodo: "No disponible",
          estado: "Pagado",
        },
      }));

      setPedidos(pedidosData);
    } catch (error) {
      console.error("Error al cargar pedidos:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  fetchPedidos();
}, []);

const actualizarEstadoPedido = async (id, nuevoEstado) => {
  try {
    await axios.put(`http://localhost:3001/api/pedidos/${id}/estado`, {
      nuevoEstado,
    });

    const res = await axios.get("http://localhost:3001/api/pedidos-recibidos");
    const data = Array.isArray(res.data) ? res.data : [];

    const pedidosData = data.map((p) => ({
      id: p.id,
      numero: `PED-${p.id}`,
      fecha: p.fecha_pedido
        ? new Date(p.fecha_pedido).toLocaleDateString("es-ES")
        : "Fecha no disponible",
      fechaEntrega: p.fecha_entrega
        ? new Date(p.fecha_entrega).toLocaleDateString("es-ES")
        : null,
      estado: p.estado || "Desconocido",
      total: Number(p.total) || 0,
      cliente: {
        nombre: p.consumidor || "Cliente desconocido",
        direccion: "No disponible",
      },
      items: [],
      envio: {
        metodo: p.metodo_envio || "Entrega a domicilio",
        costo: 5.0,
      },
      pago: {
        metodo: "No disponible",
        estado: "Pagado",
      },
    }));

    setPedidos(pedidosData);
  } catch (error) {
    console.error("Error al actualizar estado del pedido:", error);
  }
};



  // Filtrar pedidos
  const filteredPedidos = pedidos.filter((pedido) => {
    // Filtro por estado
    if (statusFilter !== "todos" && pedido.estado !== statusFilter) {
      return false
    }

    // Filtro por fecha (simplificado)
    if (
      dateFilter === "hoy" &&
      pedido.fecha !==
        new Date()
          .toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" })
          .replace(/\//g, "/")
    ) {
      return false
    }

    // Búsqueda
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        pedido.numero.toLowerCase().includes(query) ||
        pedido.cliente.nombre.toLowerCase().includes(query) ||
        pedido.items.some((item) => item.nombre.toLowerCase().includes(query))
      )
    }

    return true
  })

  // Ordenar pedidos
  const sortedPedidos = [...filteredPedidos].sort((a, b) => {
    if (sortBy === "fecha-desc") {
      return new Date(b.fecha.split("/").reverse().join("-")) - new Date(a.fecha.split("/").reverse().join("-"))
    } else if (sortBy === "fecha-asc") {
      return new Date(a.fecha.split("/").reverse().join("-")) - new Date(b.fecha.split("/").reverse().join("-"))
    } else if (sortBy === "total-desc") {
      return b.total - a.total
    } else if (sortBy === "total-asc") {
      return a.total - b.total
    }
    return 0
  })

  // Contar pedidos por estado
  const countByStatus = {
    pendiente: pedidos.filter((p) => p.estado === "Pendiente").length,
    confirmado: pedidos.filter((p) => p.estado === "Confirmado").length,
    preparacion: pedidos.filter((p) => p.estado === "En preparación").length,
    camino: pedidos.filter((p) => p.estado === "En camino").length,
    entregado: pedidos.filter((p) => p.estado === "Entregado").length,
    cancelado: pedidos.filter((p) => p.estado === "Cancelado").length,
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
\      {/* Contenido principal */}
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Encabezado */}
            <div className="mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Gestión de Pedidos</h1>
                  <p className="mt-1 text-sm text-gray-500">
                    Administra y da seguimiento a los pedidos de tus clientes
                  </p>
                </div>
                <div className="mt-4 md:mt-0 flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Exportar
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                  >
                    <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                    {loading ? "Actualizando..." : "Actualizar"}
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Tarjetas de resumen */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-yellow-400"
              >
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-yellow-100">
                    <Clock className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">Pendientes</p>
                    <p className="text-xl font-bold text-gray-900">{countByStatus.pendiente}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-blue-400"
              >
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-blue-100">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">Confirmados</p>
                    <p className="text-xl font-bold text-gray-900">{countByStatus.confirmado}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-purple-400"
              >
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-purple-100">
                    <Package className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">En preparación</p>
                    <p className="text-xl font-bold text-gray-900">{countByStatus.preparacion}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
                className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-indigo-400"
              >
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-indigo-100">
                    <Truck className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">En camino</p>
                    <p className="text-xl font-bold text-gray-900">{countByStatus.camino}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
                className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-green-400"
              >
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-green-100">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">Entregados</p>
                    <p className="text-xl font-bold text-gray-900">{countByStatus.entregado}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-red-400"
              >
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-red-100">
                    <XCircle className="h-5 w-5 text-red-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">Cancelados</p>
                    <p className="text-xl font-bold text-gray-900">{countByStatus.cancelado}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Filtros y búsqueda */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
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
                        <option value="Confirmado">Confirmado</option>
                        <option value="En preparación">En preparación</option>
                        <option value="En camino">En camino</option>
                        <option value="Entregado">Entregado</option>
                        <option value="Cancelado">Cancelado</option>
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
                        <option value="hoy">Hoy</option>
                        <option value="semana">Esta semana</option>
                        <option value="mes">Este mes</option>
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
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                    >
                      <option value="fecha-desc">Más recientes</option>
                      <option value="fecha-asc">Más antiguos</option>
                      <option value="total-desc">Mayor importe</option>
                      <option value="total-asc">Menor importe</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                      <ChevronDown className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Lista de pedidos */}
            {loading ? (
              // Esqueleto de carga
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
                {sortedPedidos.length > 0 ? (
                  <div className="space-y-4">
                    {sortedPedidos.map((pedido) => (
                      <PedidoItem key={pedido.id} pedido={pedido} onConfirmar={actualizarEstadoPedido} />

                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                    <div className="mx-auto h-16 w-16 text-gray-400">
                      <Package className="h-full w-full" />
                    </div>
                    <h3 className="mt-2 text-lg font-medium text-gray-900">No se encontraron pedidos</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      No hay pedidos que coincidan con los filtros seleccionados.
                    </p>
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
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pedidos
