"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Thermometer,
  Droplets,
  Eye,
  Waves,
  RefreshCw,
  AlertTriangle,
  Clock,
  Calendar,
  Filter,
  ChevronDown,
  BarChart3,
  Download,
  Share2,
} from "lucide-react"
import SidebarProductor from "../components/SidebarProductor"
import SensorCard from "../components/SensorCard"

const Monitoring = () => {
  const [currentTab, setCurrentTab] = useState("monitoring")
  const [sensorsData, setSensorsData] = useState({})
  const [loading, setLoading] = useState(true)
  const [selectedEstanque, setSelectedEstanque] = useState("todos")
  const [timeRange, setTimeRange] = useState("24h")
  const [alertsCount, setAlertsCount] = useState(0)

  // Estanques disponibles
  const estanques = [
    { id: "todos", nombre: "Todos los estanques" },
    { id: "estanque1", nombre: "Laguna 1 - Tambaqui" },
    
    
  ]

  // Rangos de tiempo disponibles
  const timeRanges = [
    { id: "24h", nombre: "Últimas 24 horas" },
    { id: "7d", nombre: "Últimos 7 días" },
    { id: "30d", nombre: "Últimos 30 días" },
    { id: "custom", nombre: "Personalizado" },
  ]

  // Simular carga de datos de sensores
  useEffect(() => {
    setLoading(true)

    // Simular tiempo de carga
    const timer = setTimeout(() => {
      // Generar datos aleatorios para los sensores
      const generateSensorData = (min, max, optimalMin, optimalMax, unit, trend) => {
        const value = Number.parseFloat((Math.random() * (max - min) + min).toFixed(1))
        const isOutOfRange = value < optimalMin || value > optimalMax

        return {
          value,
          unit,
          minValue: optimalMin,
          maxValue: optimalMax,
          isOutOfRange,
          trend,
          lastUpdated: "Hace 5 minutos",
        }
      }

      // Datos para cada estanque
      const data = {
        estanque1: {
          temperatura: generateSensorData(22, 28, 23, 27, "°C", "up"),
          ph: generateSensorData(7, 7, 6.8, 7, "", "down"),
          oxigeno: generateSensorData(0, 0, 0, 0, "mg/L", "down"),
          turbidez: generateSensorData(0, 30, 5, 20, "NTU", "up"),
        },
       
        
      }

      setSensorsData(data)

      // Contar alertas
      let alerts = 0
      Object.values(data).forEach((estanque) => {
        Object.values(estanque).forEach((sensor) => {
          if (sensor.isOutOfRange) alerts++
        })
      })
      setAlertsCount(alerts)

      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [timeRange, selectedEstanque])

  // Función para refrescar datos
  const refreshData = () => {
    setLoading(true)
    // Simular recarga de datos
    setTimeout(() => {
      // Aquí iría la lógica para recargar los datos
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
     

      {/* Contenido principal */}
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Encabezado */}
            <div className="mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Monitoreo de Estanques</h1>
                  <p className="mt-1 text-sm text-gray-500">
                    Visualiza y controla los parámetros de tus estanques en tiempo real
                  </p>
                </div>
                <div className="mt-4 md:mt-0 flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={refreshData}
                    disabled={loading}
                    className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                  >
                    <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                    {loading ? "Actualizando..." : "Actualizar datos"}
                  </motion.button>

                  {alertsCount > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 15 }}
                      className="bg-red-100 text-red-800 px-3 py-2 rounded-md flex items-center"
                    >
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      <span className="font-medium">
                        {alertsCount} alerta{alertsCount !== 1 ? "s" : ""}
                      </span>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* Filtros */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                  {/* Selector de estanque */}
                  <div className="relative">
                    <label htmlFor="estanque" className="block text-sm font-medium text-gray-700 mb-1">
                      Estanque
                    </label>
                    <div className="relative">
                      <select
                        id="estanque"
                        value={selectedEstanque}
                        onChange={(e) => setSelectedEstanque(e.target.value)}
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                      >
                        {estanques.map((estanque) => (
                          <option key={estanque.id} value={estanque.id}>
                            {estanque.nombre}
                          </option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  {/* Selector de rango de tiempo */}
                  <div className="relative">
                    <label htmlFor="timeRange" className="block text-sm font-medium text-gray-700 mb-1">
                      Período
                    </label>
                    <div className="relative">
                      <select
                        id="timeRange"
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                      >
                        {timeRanges.map((range) => (
                          <option key={range.id} value={range.id}>
                            {range.nombre}
                          </option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none">
                    <Filter className="h-4 w-4 mr-2" />
                    Filtros avanzados
                  </button>
                  <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none">
                    <Download className="h-4 w-4 mr-2" />
                    Exportar
                  </button>
                </div>
              </div>
            </div>

            {/* Última actualización */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="h-4 w-4 mr-1" />
                <span>Última actualización: {new Date().toLocaleTimeString()}</span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Calendar className="h-4 w-4 mr-1" />
                <span>{new Date().toLocaleDateString()}</span>
              </div>
            </div>

            {/* Tarjetas de sensores */}
            {loading ? (
              // Esqueleto de carga
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm h-40 animate-pulse">
                    <div className="p-5 h-full">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gray-200 rounded-md"></div>
                        <div className="ml-5 w-0 flex-1">
                          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                          <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                        </div>
                      </div>
                      <div className="mt-4 h-2 bg-gray-200 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                {/* Mostrar sensores según el estanque seleccionado */}
                {selectedEstanque === "todos" ? (
                  // Mostrar un sensor de cada tipo para cada estanque
                  Object.entries(sensorsData).map(([estanqueId, estanqueData], index) => (
                    <div key={estanqueId} className="mb-8">
                      <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        {estanques.find((e) => e.id === estanqueId)?.nombre}
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <SensorCard
                          title="Temperatura"
                          value={estanqueData.temperatura.value}
                          unit={estanqueData.temperatura.unit}
                          icon={Thermometer}
                          color="text-red-500"
                          bgColor="bg-red-100"
                          isOutOfRange={estanqueData.temperatura.isOutOfRange}
                          minValue={estanqueData.temperatura.minValue}
                          maxValue={estanqueData.temperatura.maxValue}
                          trend={estanqueData.temperatura.trend}
                          lastUpdated={estanqueData.temperatura.lastUpdated}
                        />
                        <SensorCard
                          title="pH"
                          value={estanqueData.ph.value}
                          unit={estanqueData.ph.unit}
                          icon={Waves}
                          color="text-blue-500"
                          bgColor="bg-blue-100"
                          isOutOfRange={estanqueData.ph.isOutOfRange}
                          minValue={estanqueData.ph.minValue}
                          maxValue={estanqueData.ph.maxValue}
                          trend={estanqueData.ph.trend}
                          lastUpdated={estanqueData.ph.lastUpdated}
                        />
                        <SensorCard
                          title="Oxígeno Disuelto"
                          value={estanqueData.oxigeno.value}
                          unit={estanqueData.oxigeno.unit}
                          icon={Droplets}
                          color="text-cyan-500"
                          bgColor="bg-cyan-100"
                          isOutOfRange={estanqueData.oxigeno.isOutOfRange}
                          minValue={estanqueData.oxigeno.minValue}
                          maxValue={estanqueData.oxigeno.maxValue}
                          trend={estanqueData.oxigeno.trend}
                          lastUpdated={estanqueData.oxigeno.lastUpdated}
                        />
                        <SensorCard
                          title="Turbidez"
                          value={estanqueData.turbidez.value}
                          unit={estanqueData.turbidez.unit}
                          icon={Eye}
                          color="text-yellow-500"
                          bgColor="bg-yellow-100"
                          isOutOfRange={estanqueData.turbidez.isOutOfRange}
                          minValue={estanqueData.turbidez.minValue}
                          maxValue={estanqueData.turbidez.maxValue}
                          trend={estanqueData.turbidez.trend}
                          lastUpdated={estanqueData.turbidez.lastUpdated}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  // Mostrar sensores del estanque seleccionado
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <SensorCard
                      title="Temperatura"
                      value={sensorsData[selectedEstanque].temperatura.value}
                      unit={sensorsData[selectedEstanque].temperatura.unit}
                      icon={Thermometer}
                      color="text-red-500"
                      bgColor="bg-red-100"
                      isOutOfRange={sensorsData[selectedEstanque].temperatura.isOutOfRange}
                      minValue={sensorsData[selectedEstanque].temperatura.minValue}
                      maxValue={sensorsData[selectedEstanque].temperatura.maxValue}
                      trend={sensorsData[selectedEstanque].temperatura.trend}
                      lastUpdated={sensorsData[selectedEstanque].temperatura.lastUpdated}
                    />
                    <SensorCard
                      title="pH"
                      value={sensorsData[selectedEstanque].ph.value}
                      unit={sensorsData[selectedEstanque].ph.unit}
                      icon={Waves}
                      color="text-blue-500"
                      bgColor="bg-blue-100"
                      isOutOfRange={sensorsData[selectedEstanque].ph.isOutOfRange}
                      minValue={sensorsData[selectedEstanque].ph.minValue}
                      maxValue={sensorsData[selectedEstanque].ph.maxValue}
                      trend={sensorsData[selectedEstanque].ph.trend}
                      lastUpdated={sensorsData[selectedEstanque].ph.lastUpdated}
                    />
                    <SensorCard
                      title="Oxígeno Disuelto"
                      value={sensorsData[selectedEstanque].oxigeno.value}
                      unit={sensorsData[selectedEstanque].oxigeno.unit}
                      icon={Droplets}
                      color="text-cyan-500"
                      bgColor="bg-cyan-100"
                      isOutOfRange={sensorsData[selectedEstanque].oxigeno.isOutOfRange}
                      minValue={sensorsData[selectedEstanque].oxigeno.minValue}
                      maxValue={sensorsData[selectedEstanque].oxigeno.maxValue}
                      trend={sensorsData[selectedEstanque].oxigeno.trend}
                      lastUpdated={sensorsData[selectedEstanque].oxigeno.lastUpdated}
                    />
                    <SensorCard
                      title="Turbidez"
                      value={sensorsData[selectedEstanque].turbidez.value}
                      unit={sensorsData[selectedEstanque].turbidez.unit}
                      icon={Eye}
                      color="text-yellow-500"
                      bgColor="bg-yellow-100"
                      isOutOfRange={sensorsData[selectedEstanque].turbidez.isOutOfRange}
                      minValue={sensorsData[selectedEstanque].turbidez.minValue}
                      maxValue={sensorsData[selectedEstanque].turbidez.maxValue}
                      trend={sensorsData[selectedEstanque].turbidez.trend}
                      lastUpdated={sensorsData[selectedEstanque].turbidez.lastUpdated}
                    />
                  </div>
                )}
              </>
            )}

            {/* Gráfica principal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-lg shadow-sm mt-6"
            >
              <div className="px-6 py-5 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Tendencias de Parámetros</h3>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md text-sm font-medium">
                      Temperatura
                    </button>
                    <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-md text-sm font-medium">
                      pH
                    </button>
                    <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-md text-sm font-medium">
                      Oxígeno
                    </button>
                    <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-md text-sm font-medium">
                      Turbidez
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="h-80 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-gray-400 mx-auto" />
                    <p className="mt-2 text-sm text-gray-500">Gráfica de tendencias de parámetros</p>
                    <p className="text-xs text-gray-400">(Representación visual de los datos históricos)</p>
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex justify-between">
                <button className="text-sm text-blue-600 hover:text-blue-800 flex items-center">
                  <Download className="h-4 w-4 mr-1" />
                  Descargar datos
                </button>
                <button className="text-sm text-blue-600 hover:text-blue-800 flex items-center">
                  <Share2 className="h-4 w-4 mr-1" />
                  Compartir
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Monitoring
