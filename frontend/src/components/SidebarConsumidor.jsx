"use client"
import { motion } from "framer-motion"
import {
  Home,
  ShoppingBag,
  ShoppingCart,
  Package,
  User,
  HelpCircle,
  LogOut,
} from "lucide-react"

const SidebarConsumidor = ({ currentTab, setCurrentTab, closeSidebar }) => {
  const handleTabChange = (tabId) => {
    setCurrentTab(tabId)
    if (closeSidebar) closeSidebar()
  }

  const groupedItems = {
    PRINCIPAL: [
      { id: "inicio", label: "Inicio", icon: Home },
      { id: "tienda", label: "Productores", icon: ShoppingBag },
      { id: "carrito", label: "Carrito", icon: ShoppingCart, badge: "3" },
    ],
    HERRAMIENTAS: [
      { id: "pedidos", label: "Mis Pedidos", icon: Package },
    ],
    CONFIGURACIÓN: [
      { id: "perfil", label: "Mi Perfil", icon: User },
      { id: "ayuda", label: "Ayuda", icon: HelpCircle },
    ],
  }
  const handleLogout = () => {
    // Elimina el token o datos del usuario almacenados
    localStorage.removeItem("token") // o ajusta según tu clave
  
    // Redirige al login
    window.location.href = "/login"
  }
  
  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200 text-gray-700">
      {/* Header */}
      <div className="flex items-center px-4 py-5 border-b border-gray-200">
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-lg mr-2">
          <img src="/logo.svg" alt="Logo" className="w-6 h-6 text-white" />
        </div>
        <div>
        <h2 className="text-xl font-bold text-gray-800">NaturaPiscis</h2>

         
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {Object.entries(groupedItems).map(([groupTitle, items]) => (
          <div key={groupTitle} className="mb-6">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">{groupTitle}</p>
            {items.map(({ id, label, icon: Icon, badge }) => (
              <motion.button
                key={id}
                onClick={() => handleTabChange(id)}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                className={`group flex items-center w-full px-3 py-2 rounded-md text-sm font-medium transition ${
                  currentTab === id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Icon className={`h-5 w-5 mr-3 ${currentTab === id ? "text-blue-600" : "text-gray-400"}`} />
                {label}
                {badge && (
                  <span className="ml-auto inline-block py-0.5 px-2 text-xs rounded-full bg-blue-100 text-blue-800">
                    {badge}
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-gray-200">
        <motion.button
          onClick={handleLogout}
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center w-full text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md px-3 py-2 transition"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Cerrar sesión
        </motion.button>
      </div>
    </div>
  )
}

export default SidebarConsumidor
