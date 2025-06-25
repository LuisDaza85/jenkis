"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Search,
  Star,
  StarOff,
  Trash2,
  Send,
  Paperclip,
  MoreVertical,
  ChevronDown,
  Mail,
  MailOpen,
  Archive,
  Inbox,
} from "lucide-react"

const Mensajes = () => {
  // Estado para mensajes y mensaje seleccionado
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFolder, setActiveFolder] = useState("inbox")

  // Datos de ejemplo para mensajes
  const mensajesEjemplo = [
    {
      id: 1,
      remitente: "Carlos Mendoza",
      email: "carlos@distribuidoramar.com",
      asunto: "Pedido de tilapia para restaurante",
      contenido:
        "Hola, estamos interesados en realizar un pedido semanal de tilapia fresca para nuestro restaurante. Necesitaríamos aproximadamente 25kg por semana. ¿Podrías enviarnos información sobre precios y disponibilidad? Gracias.",
      fecha: "10:30 AM",
      leido: false,
      destacado: true,
      avatar: "/placeholder.svg?height=40&width=40",
      folder: "inbox",
    },
    {
      id: 2,
      remitente: "María Rodríguez",
      email: "maria@acuiculturasostenible.org",
      asunto: "Invitación a feria de acuicultura",
      contenido:
        "Estimado productor, nos complace invitarle a participar en la Feria Internacional de Acuicultura Sostenible que se celebrará del 15 al 18 de noviembre en el Centro de Convenciones. Como productor destacado, nos encantaría contar con su participación en el panel de expertos sobre técnicas innovadoras en acuicultura. Por favor, confirme su asistencia antes del 30 de octubre. Adjunto encontrará el programa completo del evento y los detalles de participación.",
      fecha: "Ayer",
      leido: true,
      destacado: false,
      avatar: "/placeholder.svg?height=40&width=40",
      folder: "inbox",
    },
    {
      id: 3,
      remitente: "Juan Pérez",
      email: "juan@supermercadosdelnorte.com",
      asunto: "Propuesta de colaboración",
      contenido:
        "Estimado productor, desde Supermercados del Norte estamos buscando proveedores locales de productos acuícolas para nuestra nueva línea de productos frescos y sostenibles. Nos interesaría establecer una relación comercial a largo plazo con productores comprometidos con la calidad y la sostenibilidad. ¿Podríamos concertar una reunión para discutir posibles términos de colaboración? Saludos cordiales.",
      fecha: "23 Oct",
      leido: true,
      destacado: true,
      avatar: "/placeholder.svg?height=40&width=40",
      folder: "inbox",
    },
    {
      id: 4,
      remitente: "Ana Gómez",
      email: "ana@certificadoraorganica.com",
      asunto: "Resultados de certificación",
      contenido:
        "Le informamos que hemos completado el proceso de evaluación para la certificación orgánica de su producción acuícola. Nos complace comunicarle que su instalación ha cumplido con todos los requisitos necesarios para obtener nuestra certificación. En los próximos días recibirá por correo postal el certificado oficial y las etiquetas correspondientes. Felicitaciones por su compromiso con la producción orgánica y sostenible.",
      fecha: "20 Oct",
      leido: true,
      destacado: false,
      avatar: "/placeholder.svg?height=40&width=40",
      folder: "archive",
    },
    {
      id: 5,
      remitente: "Roberto Sánchez",
      email: "roberto@equiposacuicolas.com",
      asunto: "Nuevos sistemas de monitoreo",
      contenido:
        "Hola, queríamos informarte sobre nuestros nuevos sistemas de monitoreo de calidad del agua con tecnología IoT. Estos sistemas permiten el control remoto y en tiempo real de todos los parámetros críticos para tu producción acuícola. Actualmente tenemos una promoción especial para productores registrados en NaturaPiscis. ¿Te interesaría una demostración virtual del sistema?",
      fecha: "18 Oct",
      leido: false,
      destacado: false,
      avatar: "/placeholder.svg?height=40&width=40",
      folder: "inbox",
    },
  ]

  // Filtrar mensajes según la carpeta activa y término de búsqueda
  const filteredMessages = mensajesEjemplo.filter(
    (mensaje) =>
      mensaje.folder === activeFolder &&
      (mensaje.remitente.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mensaje.asunto.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mensaje.contenido.toLowerCase().includes(searchTerm.toLowerCase())),
  )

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

  // Carpetas de mensajes
  const folders = [
    { id: "inbox", name: "Bandeja de entrada", icon: Inbox, count: 4 },
    { id: "starred", name: "Destacados", icon: Star, count: 2 },
    { id: "sent", name: "Enviados", icon: Send, count: 0 },
    { id: "archive", name: "Archivados", icon: Archive, count: 1 },
    { id: "trash", name: "Papelera", icon: Trash2, count: 0 },
  ]

  return (
    <motion.div className="h-full flex flex-col" initial="hidden" animate="visible" variants={containerVariants}>
      <motion.div variants={itemVariants} className="p-6 border-b">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Mensajes</h1>
            <p className="text-gray-600">Gestiona tu comunicación con clientes y proveedores</p>
          </div>
          <motion.button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail size={16} />
            <span>Nuevo Mensaje</span>
          </motion.button>
        </div>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar mensajes..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </motion.div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar de carpetas */}
        <motion.div variants={itemVariants} className="w-64 border-r bg-gray-50 p-4 overflow-y-auto hidden md:block">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Carpetas</h3>
          {folders.map((folder) => (
            <motion.button
              key={folder.id}
              className={`flex items-center justify-between w-full px-3 py-2 rounded-lg mb-1 text-left ${
                activeFolder === folder.id ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => setActiveFolder(folder.id)}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center">
                <folder.icon size={18} className="mr-3" />
                <span>{folder.name}</span>
              </div>
              {folder.count > 0 && (
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    activeFolder === folder.id ? "bg-blue-100" : "bg-gray-200"
                  }`}
                >
                  {folder.count}
                </span>
              )}
            </motion.button>
          ))}

          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-6 mb-4">Etiquetas</h3>
          {["Clientes", "Proveedores", "Urgente", "Seguimiento"].map((tag, index) => (
            <motion.div
              key={tag}
              className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg mb-1 cursor-pointer"
              whileHover={{ x: 5 }}
            >
              <div
                className="w-3 h-3 rounded-full mr-3"
                style={{
                  backgroundColor: ["#3B82F6", "#10B981", "#EF4444", "#F59E0B"][index % 4],
                }}
              />
              <span>{tag}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Lista de mensajes y vista de detalle */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Lista de mensajes */}
          <motion.div
            variants={itemVariants}
            className={`w-full md:w-96 border-r overflow-y-auto ${selectedMessage && "hidden md:block"}`}
          >
            {filteredMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <MailOpen size={48} className="mb-4 opacity-50" />
                <p>No hay mensajes en esta carpeta</p>
              </div>
            ) : (
              filteredMessages.map((mensaje) => (
                <motion.div
                  key={mensaje.id}
                  className={`border-b cursor-pointer p-4 hover:bg-gray-50 ${
                    !mensaje.leido ? "bg-blue-50" : ""
                  } ${selectedMessage?.id === mensaje.id ? "bg-blue-100" : ""}`}
                  onClick={() => setSelectedMessage(mensaje)}
                  whileHover={{ backgroundColor: "#F9FAFB" }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start mb-2">
                    <img
                      src={mensaje.avatar || "/placeholder.svg"}
                      alt={mensaje.remitente}
                      className="w-10 h-10 rounded-full mr-3"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <h3
                          className={`text-sm font-semibold truncate ${!mensaje.leido ? "text-gray-900" : "text-gray-700"}`}
                        >
                          {mensaje.remitente}
                        </h3>
                        <span className="text-xs text-gray-500">{mensaje.fecha}</span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">{mensaje.email}</p>
                    </div>
                  </div>
                  <h4 className={`text-sm mb-1 truncate ${!mensaje.leido ? "font-semibold" : ""}`}>{mensaje.asunto}</h4>
                  <p className="text-xs text-gray-600 truncate">{mensaje.contenido}</p>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex space-x-2">
                      {mensaje.destacado && <Star size={16} className="text-yellow-500" />}
                    </div>
                    {!mensaje.leido && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>

          {/* Vista de detalle del mensaje */}
          {selectedMessage ? (
            <motion.div
              className="flex-1 flex flex-col overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-4 border-b flex justify-between items-center">
                <button className="md:hidden flex items-center text-gray-600" onClick={() => setSelectedMessage(null)}>
                  <ChevronDown size={20} className="transform rotate-90 mr-1" />
                  <span>Volver</span>
                </button>
                <div className="flex space-x-2">
                  <motion.button
                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Archive size={18} />
                  </motion.button>
                  <motion.button
                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Trash2 size={18} />
                  </motion.button>
                  <motion.button
                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {selectedMessage.destacado ? <StarOff size={18} className="text-yellow-500" /> : <Star size={18} />}
                  </motion.button>
                  <motion.button
                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <MoreVertical size={18} />
                  </motion.button>
                </div>
              </div>
              <div className="p-6 overflow-y-auto flex-1">
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-4">{selectedMessage.asunto}</h2>
                  <div className="flex items-start mb-4">
                    <img
                      src={selectedMessage.avatar || "/placeholder.svg"}
                      alt={selectedMessage.remitente}
                      className="w-10 h-10 rounded-full mr-3"
                      
                    />
                    <div>
                      <div className="flex items-center">
                        <h3 className="font-medium text-gray-900">{selectedMessage.remitente}</h3>
                        <span className="mx-2 text-gray-400">•</span>
                        <span className="text-sm text-gray-500">{selectedMessage.fecha}</span>
                      </div>
                      <p className="text-sm text-gray-500">{selectedMessage.email}</p>
                    </div>
                  </div>
                  <div className="prose max-w-none text-gray-700">
                    <p>{selectedMessage.contenido}</p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center mb-4">
                      <h4 className="font-medium">Responder</h4>
                    </div>
                    <textarea
                      className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Escribe tu respuesta aquí..."
                      rows={4}
                    />
                    <div className="flex justify-between mt-3">
                      <div className="flex space-x-2">
                        <motion.button
                          className="p-2 text-gray-500 hover:bg-gray-200 rounded-full"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Paperclip size={18} />
                        </motion.button>
                      </div>
                      <motion.button
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Send size={16} />
                        <span>Enviar</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50 p-6 text-gray-500">
              <div className="text-center">
                <Mail size={48} className="mx-auto mb-4 opacity-30" />
                <h3 className="text-lg font-medium mb-2">Selecciona un mensaje</h3>
                <p className="max-w-md">Selecciona un mensaje de la lista para ver su contenido completo</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default Mensajes
