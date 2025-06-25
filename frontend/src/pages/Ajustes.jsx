"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Settings,
  Save,
  Bell,
  Lock,
  User,
  Globe,
  Database,
  Monitor,
  CreditCard,
  Smartphone,
  Moon,
  Sun,
  ToggleLeft,
  ToggleRight,
  ChevronRight,
  Check,
} from "lucide-react"

const Ajustes = () => {
  // Estado para las diferentes secciones de configuración
  const [activeSection, setActiveSection] = useState("general")
  const [darkMode, setDarkMode] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [autoSave, setAutoSave] = useState(true)
  const [language, setLanguage] = useState("es")
  const [currency, setCurrency] = useState("MXN")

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

  // Secciones de configuración
  const sections = [
    { id: "general", label: "General", icon: Settings },
    { id: "account", label: "Cuenta", icon: User },
    { id: "notifications", label: "Notificaciones", icon: Bell },
    { id: "security", label: "Seguridad", icon: Lock },
    { id: "appearance", label: "Apariencia", icon: Monitor },
    { id: "language", label: "Idioma y región", icon: Globe },
    { id: "billing", label: "Facturación", icon: CreditCard },
    { id: "data", label: "Datos y almacenamiento", icon: Database },
    { id: "mobile", label: "Aplicación móvil", icon: Smartphone },
  ]

  // Toggle switch component
  const ToggleSwitch = ({ enabled, onChange, label }) => (
    <div className="flex items-center justify-between py-3">
      <span className="text-gray-700">{label}</span>
      <motion.button
        className="relative inline-flex items-center"
        onClick={() => onChange(!enabled)}
        whileTap={{ scale: 0.95 }}
      >
        {enabled ? (
          <ToggleRight size={24} className="text-blue-600" />
        ) : (
          <ToggleLeft size={24} className="text-gray-400" />
        )}
      </motion.button>
    </div>
  )

  // Renderizar contenido según la sección activa
  const renderContent = () => {
    switch (activeSection) {
      case "general":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Preferencias generales</h3>
              <div className="space-y-1 divide-y">
                <ToggleSwitch enabled={autoSave} onChange={setAutoSave} label="Guardar cambios automáticamente" />
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Zona horaria</span>
                  <select className="border border-gray-200 rounded-md text-sm p-2">
                    <option>América/Ciudad de México (GMT-6)</option>
                    <option>América/Bogotá (GMT-5)</option>
                    <option>América/Santiago (GMT-4)</option>
                    <option>Europa/Madrid (GMT+1)</option>
                  </select>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Formato de fecha</span>
                  <select className="border border-gray-200 rounded-md text-sm p-2">
                    <option>DD/MM/AAAA</option>
                    <option>MM/DD/AAAA</option>
                    <option>AAAA-MM-DD</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Unidades de medida</h3>
              <div className="space-y-1 divide-y">
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Sistema de unidades</span>
                  <select className="border border-gray-200 rounded-md text-sm p-2">
                    <option>Métrico (kg, cm, °C)</option>
                    <option>Imperial (lb, in, °F)</option>
                  </select>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Formato de volumen</span>
                  <select className="border border-gray-200 rounded-md text-sm p-2">
                    <option>Litros (L)</option>
                    <option>Metros cúbicos (m³)</option>
                    <option>Galones (gal)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )

      case "appearance":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Tema y apariencia</h3>
              <div className="space-y-1 divide-y">
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Modo oscuro</span>
                  <motion.button
                    className="relative inline-flex items-center"
                    onClick={() => setDarkMode(!darkMode)}
                    whileTap={{ scale: 0.95 }}
                  >
                    {darkMode ? (
                      <Moon size={24} className="text-blue-600" />
                    ) : (
                      <Sun size={24} className="text-amber-500" />
                    )}
                  </motion.button>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Densidad de contenido</span>
                  <select className="border border-gray-200 rounded-md text-sm p-2">
                    <option>Compacta</option>
                    <option>Normal</option>
                    <option>Espaciada</option>
                  </select>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Tamaño de fuente</span>
                  <select className="border border-gray-200 rounded-md text-sm p-2">
                    <option>Pequeño</option>
                    <option>Mediano</option>
                    <option>Grande</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Personalización</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Color principal</label>
                  <div className="flex space-x-2">
                    {["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"].map((color) => (
                      <motion.button
                        key={color}
                        className={`w-8 h-8 rounded-full ${
                          color === "#3B82F6" ? "ring-2 ring-offset-2 ring-blue-600" : ""
                        }`}
                        style={{ backgroundColor: color }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Diseño del dashboard</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Clásico", "Moderno", "Compacto"].map((layout, index) => (
                      <motion.div
                        key={layout}
                        className={`border ${
                          index === 1 ? "border-blue-500 bg-blue-50" : "border-gray-200"
                        } rounded-lg p-3 text-center cursor-pointer`}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="h-12 bg-gray-100 rounded mb-2 flex items-center justify-center">
                          {index === 1 && <Check size={16} className="text-blue-500" />}
                        </div>
                        <span className="text-sm">{layout}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case "language":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Idioma y localización</h3>
              <div className="space-y-1 divide-y">
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Idioma de la plataforma</span>
                  <select
                    className="border border-gray-200 rounded-md text-sm p-2"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    <option value="es">Español</option>
                    <option value="en">English</option>
                    <option value="pt">Português</option>
                    <option value="fr">Français</option>
                  </select>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Moneda</span>
                  <select
                    className="border border-gray-200 rounded-md text-sm p-2"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                  >
                    <option value="MXN">Peso Mexicano (MXN)</option>
                    <option value="USD">Dólar Estadounidense (USD)</option>
                    <option value="EUR">Euro (EUR)</option>
                    <option value="COP">Peso Colombiano (COP)</option>
                  </select>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Formato numérico</span>
                  <select className="border border-gray-200 rounded-md text-sm p-2">
                    <option>1,234.56</option>
                    <option>1.234,56</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Traducción</h3>
              <div className="space-y-1 divide-y">
                <ToggleSwitch enabled={true} onChange={() => {}} label="Traducir automáticamente mensajes" />
                <ToggleSwitch
                  enabled={false}
                  onChange={() => {}}
                  label="Mostrar nombres de productos en múltiples idiomas"
                />
              </div>
            </div>
          </div>
        )

      case "notifications":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Preferencias de notificaciones</h3>
              <div className="space-y-1 divide-y">
                <ToggleSwitch
                  enabled={notificationsEnabled}
                  onChange={setNotificationsEnabled}
                  label="Activar notificaciones"
                />
                <ToggleSwitch enabled={true} onChange={() => {}} label="Notificaciones por email" />
                <ToggleSwitch enabled={true} onChange={() => {}} label="Notificaciones push" />
                <ToggleSwitch enabled={false} onChange={() => {}} label="Notificaciones SMS" />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Tipos de alertas</h3>
              <div className="space-y-1 divide-y">
                <ToggleSwitch enabled={true} onChange={() => {}} label="Alertas de sensores" />
                <ToggleSwitch enabled={true} onChange={() => {}} label="Nuevos pedidos" />
                <ToggleSwitch label="Nuevos pedidos" />
                <ToggleSwitch enabled={true} onChange={() => {}} label="Actualizaciones del sistema" />
                <ToggleSwitch enabled={false} onChange={() => {}} label="Noticias y marketing" />
              </div>
            </div>
          </div>
        )

      default:
        return (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <Settings size={48} className="mb-4 opacity-30" />
            <h3 className="text-lg font-medium mb-2">Configuración en desarrollo</h3>
            <p>Esta sección está actualmente en desarrollo</p>
          </div>
        )
    }
  }

  return (
    <motion.div
      className="h-full flex flex-col md:flex-row overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Sidebar de configuración */}
      <motion.div
        variants={itemVariants}
        className="w-full md:w-64 border-b md:border-r md:border-b-0 bg-gray-50 overflow-y-auto"
      >
        <div className="p-4">
          <h2 className="text-xl font-bold text-gray-800 mb-1">Ajustes</h2>
          <p className="text-sm text-gray-600 mb-4">Configura tu cuenta y preferencias</p>

          <div className="space-y-1">
            {sections.map((section) => (
              <motion.button
                key={section.id}
                className={`flex items-center w-full px-3 py-2 rounded-lg text-left ${
                  activeSection === section.id ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setActiveSection(section.id)}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <section.icon size={18} className="mr-3" />
                <span>{section.label}</span>
                <ChevronRight size={16} className="ml-auto" />
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Contenido principal */}
      <motion.div variants={itemVariants} className="flex-1 p-6 overflow-y-auto">
        {renderContent()}

        <div className="mt-6 flex justify-end">
          <motion.button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Save size={16} />
            <span>Guardar cambios</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Ajustes
