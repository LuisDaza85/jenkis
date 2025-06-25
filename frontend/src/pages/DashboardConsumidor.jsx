"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Bell, Search, Fish } from "lucide-react"
import SidebarConsumidor from "../components/SidebarConsumidor"

// Importar componentes de las diferentes secciones
import Inicio from "./Inicio"
import Tienda from "./Tienda"
import Carrito from "./Carrito"
import MisPedidos from "./MisPedidos"
import PerfilConsumidor from "./PerfilConsumidor"
import AyudaConsumidor from "./AyudaConsumidor"
import Favoritos from "./Favoritos"
import Notificaciones from "./Notificaciones"
import Ajustes from "./Ajustes"

const DashboardConsumidor = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentTab, setCurrentTab] = useState("inicio")
  const [searchQuery, setSearchQuery] = useState("")
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  // Notificaciones de ejemplo
  const notifications = [
    {
      id: 1,
      title: "Pedido enviado",
      message: "Tu pedido #12345 ha sido enviado y llegará en 2 días.",
      time: "Hace 30 minutos",
      read: false,
    },
    {
      id: 2,
      title: "Oferta especial",
      message: "¡20% de descuento en trucha arcoíris este fin de semana!",
      time: "Hace 2 horas",
      read: false,
    },
    {
      id: 3,
      title: "Nuevo producto",
      message: "Hemos añadido camarones de río a nuestro catálogo.",
      time: "Hace 1 día",
      read: true,
    },
  ]

  // Renderizar el componente correspondiente según la pestaña activa
  const renderComponent = () => {
    switch (currentTab) {
      case "inicio":
        return <Inicio />
      case "tienda":
        return <Tienda />
      case "carrito":
        return <Carrito />
      case "pedidos":
        return <MisPedidos />
      case "perfil":
        return <PerfilConsumidor />
      case "ayuda":
        return <AyudaConsumidor />
      case "favoritos":
        return <Favoritos />
      case "notificaciones":
        return <Notificaciones />
      case "ajustes":
        return <Ajustes />
      default:
        return <Inicio />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="flex items-center justify-between px-4 py-3 lg:px-6">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex items-center ml-2 lg:ml-0">
              <motion.div
                whileHover={{ rotate: 15 }}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-lg mr-2"
              >
                <Fish className="h-6 w-6 text-white" />
              </motion.div>
              <h1 className="text-xl font-bold text-gray-800">NaturaPiscis</h1>
            </div>
          </div>

          {/* Buscador */}
          <div className="hidden md:flex flex-1 max-w-lg mx-4">
            <div className="w-full relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Buscar productos, especies, productores..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Notificaciones */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-full text-gray-600 hover:bg-gray-100 relative"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <Bell className="h-6 w-6" />
                {notifications.filter((n) => !n.read).length > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {notifications.filter((n) => !n.read).length}
                  </span>
                )}
              </motion.button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50"
                  >
                    <div className="p-3 border-b border-gray-200">
                      <h3 className="font-semibold text-gray-700">Notificaciones</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-3 border-b border-gray-100 ${!notification.read ? "bg-blue-50" : ""}`}
                          >
                            <h4 className="text-sm font-medium text-gray-800">{notification.title}</h4>
                            <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center text-gray-500">No hay notificaciones</div>
                      )}
                    </div>
                    <div className="p-2 border-t border-gray-200">
                      <button className="w-full text-center text-sm text-blue-600 hover:text-blue-800 p-1">
                        Ver todas las notificaciones
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center">
              <div className="hidden md:block mr-3">
                <p className="text-sm font-medium text-gray-800">Luis </p>
                <p className="text-xs text-gray-500"></p>
              </div>
              <div className="relative">
                <button className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold border-2 border-white shadow">
                  LD
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Buscador móvil */}
        <div className="px-4 py-2 md:hidden">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar móvil */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40"
            >
              <div className="absolute inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)}></div>
              <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
                <div className="absolute top-0 right-0 -mr-12 pt-2">
                  <button
                    className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                    onClick={() => setSidebarOpen(false)}
                  >
                    <span className="sr-only">Cerrar sidebar</span>
                    <X className="h-6 w-6 text-white" />
                  </button>
                </div>
                <SidebarConsumidor
                  currentTab={currentTab}
                  setCurrentTab={(tab) => {
                    setCurrentTab(tab)
                    setSidebarOpen(false)
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sidebar estático para pantallas grandes */}
        <div className="hidden lg:flex lg:flex-shrink-0">
          <div className="flex flex-col w-64 border-r border-gray-200 bg-white">
            <SidebarConsumidor currentTab={currentTab} setCurrentTab={setCurrentTab} />
          </div>
        </div>

        {/* Contenido principal */}
        <main className="flex-1 overflow-auto">{renderComponent()}</main>
      </div>
    </div>
  )
}

export default DashboardConsumidor
