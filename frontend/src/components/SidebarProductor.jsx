"use client"
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  BarChart3,
  Bell,
  Droplets,
  Fish,
  Home,
  LogOut,
  MessageSquare,
  Settings,
  User,
  ClipboardList,
  Package,
  HelpCircle,
  ChevronRight,
} from "lucide-react"


const SidebarProductor = ({ currentTab, setCurrentTab }) => {
  const [expanded, setExpanded] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  // Detectar si es dispositivo móvil
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 1024)
      if (window.innerWidth < 1024) {
        setExpanded(false)
      } else {
        setExpanded(true)
      }
    }

    checkIfMobile()
    window.addEventListener("resize", checkIfMobile)

    return () => {
      window.removeEventListener("resize", checkIfMobile)
    }
  }, [])

  // Menú principal
  const mainMenu = [
    { id: "dashboard", icon: Home, text: "Dashboard", path: "/dashboard" },
    { id: "monitoring", icon: Droplets, text: "Monitoreo", path: "/monitoring" },
    { id: "pedidos", icon: ClipboardList, text: "Pedidos", path: "/pedidos", badge: "5" },
    { id: "inventario", icon: Package, text: "Inventario", path: "/inventario" },
  ]

  // Menú secundario
  const secondaryMenu = [
    { id: "estadisticas", icon: BarChart3, text: "Estadísticas", path: "/estadisticas" },
    { id: "mensajes", icon: MessageSquare, text: "Mensajes", path: "/mensajes", badge: "3" },
    { id: "notificaciones", icon: Bell, text: "Notificaciones", path: "/notificaciones", badge: "7" },
  ]

  // Animaciones para el sidebar
  const sidebarVariants = {
    expanded: { width: "16rem" },
    collapsed: { width: isMobile ? "0" : "5rem" },
  }

  // Animaciones para el texto
  const textVariants = {
    expanded: { opacity: 1, display: "block" },
    collapsed: { opacity: 0, display: "none", transition: { duration: 0.2 } },
  }
  const handleLogout = () => {
    // Elimina el token o datos del usuario almacenados
    localStorage.removeItem("token") // o ajusta según tu clave
  
    // Redirige al login
    window.location.href = "/welcomemenu"
  }
  
  return (
    <motion.div
      initial={expanded ? "expanded" : "collapsed"}
      animate={expanded ? "expanded" : "collapsed"}
      variants={sidebarVariants}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`h-screen bg-white border-r border-gray-200 flex flex-col ${
        isMobile && !expanded ? "w-0 overflow-hidden" : ""
      }`}
    >
      {/* Botón para expandir/colapsar */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={`absolute top-5 -right-3 bg-white border border-gray-200 rounded-full p-1 shadow-md z-10 ${
          isMobile && !expanded ? "right-auto left-5" : ""
        }`}
      >
        <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronRight className="h-4 w-4 text-gray-600" />
        </motion.div>
      </button>

      {/* Logo y título */}
      <div className="flex items-center p-4 h-16">
        <motion.div whileHover={{ rotate: 15 }} className="bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-lg">
          <Fish className="h-6 w-6 text-white" />
        </motion.div>
        <motion.div variants={textVariants} className="ml-3 overflow-hidden">
          <h2 className="text-xl font-bold text-gray-800">NaturaPiscis</h2>
        </motion.div>
      </div>

      {/* Menú principal */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        <div className="mb-6">
          <motion.p
            variants={textVariants}
            className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2"
          >
            Principal
          </motion.p>
          {mainMenu.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              text={item.text}
              isActive={currentTab === item.id}
              onClick={() => setCurrentTab(item.id)}
              badge={item.badge}
              expanded={expanded}
            />
          ))}
        </div>

        <div className="mb-6">
          <motion.p
            variants={textVariants}
            className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2"
          >
            Herramientas
          </motion.p>
          {secondaryMenu.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              text={item.text}
              isActive={currentTab === item.id}
              onClick={() => setCurrentTab(item.id)}
              badge={item.badge}
              expanded={expanded}
            />
          ))}
        </div>

        <div>
          <motion.p
            variants={textVariants}
            className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2"
          >
            Configuración
          </motion.p>
          <SidebarItem
            icon={User}
            text="Perfil"
            isActive={currentTab === "perfil"}
            onClick={() => setCurrentTab("perfil")}
            expanded={expanded}
          />
          <SidebarItem
            icon={Settings}
            text="Ajustes"
            isActive={currentTab === "ajustes"}
            onClick={() => setCurrentTab("ajustes")}
            expanded={expanded}
          />
          <SidebarItem
            icon={HelpCircle}
            text="Ayuda"
            isActive={currentTab === "ayuda"}
            onClick={() => setCurrentTab("ayuda")}
            expanded={expanded}
          />
        </div>
      </nav>

      {/* Perfil de usuario */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
            CM
          </div>
          <motion.div variants={textVariants} className="ml-3">
            <p className="text-sm font-medium text-gray-700">Luis Daza</p>
            <div className="flex items-center">
            <button
              onClick={handleLogout}
              className="text-xs font-medium text-gray-500 hover:text-gray-700 flex items-center"
          >
              <LogOut className="h-3 w-3 mr-1" />
               Cerrar sesión
              </button>

              
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

// Componente para cada item del sidebar
const SidebarItem = ({ icon: Icon, text, isActive, onClick, badge, expanded }) => {
  const textVariants = {
    expanded: { opacity: 1, display: "block" },
    collapsed: { opacity: 0, display: "none", transition: { duration: 0.2 } },
  }

  return (
    <motion.a
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md cursor-pointer ${
        isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
      } ${!expanded ? "justify-center" : ""}`}
    >
      <Icon
        className={`${expanded ? "mr-3" : ""} h-5 w-5 ${isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-500"}`}
      />
      <motion.span variants={textVariants}>{text}</motion.span>
      {badge && expanded && (
        <motion.span
          variants={textVariants}
          className={`ml-auto inline-block py-0.5 px-2 text-xs rounded-full ${
            isActive ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-600 group-hover:bg-gray-200"
          }`}
        >
          {badge}
        </motion.span>
      )}
      {badge && !expanded && (
        <span
          className={`absolute top-0 right-0 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center ${
            isActive ? "bg-blue-600" : ""
          }`}
        >
          {badge}
        </span>
      )}
    </motion.a>
  )
}

export default SidebarProductor
