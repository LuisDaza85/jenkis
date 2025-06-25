"use client"
import { useState, useEffect } from "react"
import SidebarProductor from "../components/SidebarProductor"
import Monitoring from "./Monitoring"
import Pedidos from "./Pedidos"
import Inventario from "./Inventario"
import Estadisticas from "./Estadisticas"
import Mensajes from "./Mensajes"
import Notificaciones from "./Notificaciones"
import Ajustes from "./Ajustes"
import Ayuda from "./Ayuda"
import { Outlet } from "react-router-dom"


import PerfilProductor from "./PerfilProductor"
import { motion, AnimatePresence } from "framer-motion"
import {
  BarChart3, Bell, Droplets, Fish, Menu, Plus,
  Thermometer, X, AlertTriangle, Eye, Waves
} from "lucide-react"
import SensorCard from "../components/SensorCard"

const DashboardProductor = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentTab, setCurrentTab] = useState("dashboard")
  const [chartData, setChartData] = useState({})
  const [alerts, setAlerts] = useState([])
  const [alertsOpen, setAlertsOpen] = useState(false)

  useEffect(() => {
    const random = (min, max) => Number((Math.random() * (max - min) + min).toFixed(1))
    const labels = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]

    setChartData({
      temperatura: { labels, data: Array(7).fill().map(() => random(22, 28)), current: random(22, 28), min: 23, max: 27 },
      ph: { labels, data: Array(7).fill().map(() => random(6.5, 8.5)), current: random(6.5, 8.5), min: 6.8, max: 8.2 },
      oxigeno: { labels, data: Array(7).fill().map(() => random(4, 9)), current: random(4, 9), min: 5, max: 8 },
      turbidez: { labels, data: Array(7).fill().map(() => random(0, 30)), current: random(0, 30), min: 5, max: 20 }
    })
  }, [])

  useEffect(() => {
    if (Object.keys(chartData).length) {
      const a = []

      if (chartData.temperatura.current > chartData.temperatura.max)
        a.push({ id: 1, type: "danger", message: `Temperatura alta: ${chartData.temperatura.current}°C`, icon: Thermometer })
      if (chartData.oxigeno.current < chartData.oxigeno.min)
        a.push({ id: 2, type: "danger", message: `Oxígeno bajo: ${chartData.oxigeno.current} mg/L`, icon: Droplets })
      if (chartData.ph.current < chartData.ph.min || chartData.ph.current > chartData.ph.max)
        a.push({ id: 3, type: "warning", message: `pH fuera de rango: ${chartData.ph.current}`, icon: Waves })
      if (chartData.turbidez.current > chartData.turbidez.max)
        a.push({ id: 4, type: "warning", message: `Turbidez alta: ${chartData.turbidez.current} NTU`, icon: Eye })

      setAlerts(a)
    }
  }, [chartData])

  const isOutOfRange = (v, min, max) => v < min || v > max

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-30">
        <div className="flex justify-between items-center px-4 py-3">
          <div className="flex items-center">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-gray-100 rounded">
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center ml-2">
              <motion.div whileHover={{ rotate: 10 }} className="bg-cyan-500 p-2 rounded-lg mr-2">
                <Fish className="text-white w-6 h-6" />
              </motion.div>
              <h1 className="text-xl font-bold">NaturaPiscis</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className="fixed lg:hidden z-50 inset-0 bg-white w-64"
            >
              <SidebarProductor currentTab={currentTab} setCurrentTab={setCurrentTab} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="hidden lg:block">
          <SidebarProductor currentTab={currentTab} setCurrentTab={setCurrentTab} />
        </div>

        {/* Main content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {currentTab === "dashboard" && (
            <>
              <h2 className="text-2xl font-semibold mb-4">Bienvenido, Luis</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <SensorCard title="Temperatura" icon={Thermometer} value={chartData.temperatura?.current} unit="°C"
                  color="text-red-500" bgColor="bg-red-100"
                  isOutOfRange={isOutOfRange(chartData.temperatura?.current, chartData.temperatura?.min, chartData.temperatura?.max)}
                />
                <SensorCard title="pH" icon={Waves} value={chartData.ph?.current} unit=""
                  color="text-blue-500" bgColor="bg-blue-100"
                  isOutOfRange={isOutOfRange(chartData.ph?.current, chartData.ph?.min, chartData.ph?.max)}
                />
                <SensorCard title="Oxígeno Disuelto" icon={Droplets} value={chartData.oxigeno?.current} unit="mg/L"
                  color="text-cyan-500" bgColor="bg-cyan-100"
                  isOutOfRange={isOutOfRange(chartData.oxigeno?.current, chartData.oxigeno?.min, chartData.oxigeno?.max)}
                />
                <SensorCard title="Turbidez" icon={Eye} value={chartData.turbidez?.current} unit="NTU"
                  color="text-yellow-500" bgColor="bg-yellow-100"
                  isOutOfRange={isOutOfRange(chartData.turbidez?.current, chartData.turbidez?.min, chartData.turbidez?.max)}
                />
              </div>
            </>
          )}

          {currentTab === "monitoring" && (
            <>
              <Monitoring />
            </>
          )}

          {currentTab === "pedidos" && (
            <>
              <Pedidos />
            </>
          )}

          {currentTab === "inventario" && (
            <>
              <Inventario />
            </>
          )}

          {currentTab === "perfil" && (
            <>
              <PerfilProductor />
            </>
          )}
           {currentTab === "estadisticas" && (
            <>
              <Estadisticas />
            </>
          )}
           {currentTab === "mensajes" && (
            <>
              <Mensajes />
            </>
          )}
           {currentTab === "notificaciones" && (
            <>
              <Notificaciones />
            </>
          )}
           {currentTab === "ajustes" && (
            <>
              <Ajustes />
            </>
          )} {currentTab === "ayuda" && (
            <>
              <Ayuda />
            </>
          )}

        </main>
      </div>
    </div>
  )
}

export default DashboardProductor
  