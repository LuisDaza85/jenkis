"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  HelpCircle,
  Search,
  Book,
  FileText,
  MessageCircle,
  Video,
  ChevronDown,
  ChevronRight,
  ThumbsUp,
  ThumbsDown,
  Mail,
  Phone,
  Globe,
} from "lucide-react"

const Ayuda = () => {
  // Estado para búsqueda y preguntas frecuentes
  const [searchTerm, setSearchTerm] = useState("")
  const [expandedFaq, setExpandedFaq] = useState(null)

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

  // Datos de ejemplo para preguntas frecuentes
  const faqItems = [
    {
      id: 1,
      question: "¿Cómo configuro mis sensores para monitoreo remoto?",
      answer:
        'Para configurar tus sensores, ve a la sección de Monitoreo y haz clic en "Añadir sensor". Sigue las instrucciones para conectar el dispositivo a tu red WiFi y asignarle un nombre y ubicación. Una vez configurado, podrás ver los datos en tiempo real en el dashboard y recibir alertas cuando los parámetros estén fuera de los rangos establecidos.',
    },
    {
      id: 2,
      question: "¿Cómo puedo gestionar mis pedidos y entregas?",
      answer:
        'La gestión de pedidos se realiza desde la sección "Pedidos" del dashboard. Allí podrás ver todos los pedidos entrantes, confirmarlos, rechazarlos o programar entregas. Para cada pedido, puedes ver los detalles del cliente, productos solicitados, cantidades y fechas de entrega. También puedes generar facturas y guías de remisión directamente desde esta sección.',
    },
    {
      id: 3,
      question: "¿Cómo actualizo mi inventario de productos?",
      answer:
        'Para actualizar tu inventario, dirígete a la sección "Inventario" y selecciona el producto que deseas modificar. Puedes actualizar la cantidad disponible, precio, descripción y otros detalles. También puedes añadir nuevos productos haciendo clic en el botón "Añadir producto". El sistema actualizará automáticamente la disponibilidad visible para los clientes en la plataforma.',
    },
    {
      id: 4,
      question: "¿Cómo puedo ver las estadísticas de ventas y producción?",
      answer:
        'Las estadísticas están disponibles en la sección "Estadísticas" del dashboard. Allí encontrarás gráficos y datos sobre ventas, producción, clientes más frecuentes y productos más vendidos. Puedes filtrar por período (diario, semanal, mensual, anual) y exportar los informes en diferentes formatos como PDF o Excel para análisis adicionales.',
    },
    {
      id: 5,
      question: "¿Cómo configuro las notificaciones y alertas?",
      answer:
        'Para configurar notificaciones, ve a la sección "Ajustes" y selecciona "Notificaciones". Allí podrás elegir qué tipos de alertas deseas recibir (sensores, pedidos, mensajes, etc.) y por qué medios (email, push, SMS). También puedes establecer umbrales personalizados para las alertas de sensores según tus necesidades específicas de producción.',
    },
  ]

  // Recursos de ayuda
  const helpResources = [
    {
      title: "Guías y tutoriales",
      description: "Aprende a utilizar todas las funciones de la plataforma",
      icon: Book,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: "Documentación técnica",
      description: "Especificaciones detalladas y manuales",
      icon: FileText,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      title: "Videotutoriales",
      description: "Aprende visualmente con nuestros videos",
      icon: Video,
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      title: "Comunidad",
      description: "Conecta con otros productores acuícolas",
      icon: MessageCircle,
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
  ]

  // Toggle para expandir/colapsar preguntas frecuentes
  const toggleFaq = (id) => {
    if (expandedFaq === id) {
      setExpandedFaq(null)
    } else {
      setExpandedFaq(id)
    }
  }

  // Filtrar FAQs según término de búsqueda
  const filteredFaqs = faqItems.filter(
    (item) =>
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <motion.div className="p-6 h-full overflow-auto" initial="hidden" animate="visible" variants={containerVariants}>
      <motion.div variants={itemVariants} className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Centro de Ayuda</h1>
        <p className="text-gray-600">Encuentra respuestas a tus preguntas y recursos de soporte</p>
      </motion.div>

      {/* Buscador */}
      <motion.div variants={itemVariants} className="mb-8">
        <div className="relative max-w-2xl mx-auto">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar en el centro de ayuda..."
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </motion.div>

      {/* Recursos de ayuda */}
      <motion.div variants={itemVariants} className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Recursos de ayuda</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {helpResources.map((resource, index) => (
            <motion.div
              key={resource.title}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: index * 0.1 },
              }}
            >
              <div className={`p-3 ${resource.bgColor} rounded-lg inline-block mb-3`}>
                <resource.icon size={24} className={resource.color} />
              </div>
              <h3 className="font-medium text-gray-800 mb-1">{resource.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{resource.description}</p>
              <motion.a
                href="#"
                className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                whileHover={{ x: 2 }}
              >
                Explorar
                <ChevronRight size={16} className="ml-1" />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Preguntas frecuentes */}
      <motion.div variants={itemVariants} className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Preguntas frecuentes</h2>
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {filteredFaqs.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              <HelpCircle size={40} className="mx-auto mb-3 opacity-40" />
              <p>No se encontraron resultados para "{searchTerm}"</p>
              <button className="text-blue-600 mt-2" onClick={() => setSearchTerm("")}>
                Limpiar búsqueda
              </button>
            </div>
          ) : (
            filteredFaqs.map((item, index) => (
              <div key={item.id} className={index !== 0 ? "border-t border-gray-200" : ""}>
                <motion.button
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50"
                  onClick={() => toggleFaq(item.id)}
                  whileHover={{ backgroundColor: "#F9FAFB" }}
                >
                  <span className="font-medium text-gray-800">{item.question}</span>
                  <motion.div animate={{ rotate: expandedFaq === item.id ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown size={18} className="text-gray-500" />
                  </motion.div>
                </motion.button>
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedFaq === item.id ? "auto" : 0,
                    opacity: expandedFaq === item.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-4 text-gray-600">
                    <p>{item.answer}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-sm text-gray-500">¿Te ha sido útil esta respuesta?</div>
                      <div className="flex space-x-2">
                        <motion.button
                          className="p-1 text-gray-400 hover:text-green-500"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <ThumbsUp size={16} />
                        </motion.button>
                        <motion.button
                          className="p-1 text-gray-400 hover:text-red-500"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <ThumbsDown size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))
          )}
        </div>
      </motion.div>

      {/* Contacto */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">¿Necesitas más ayuda?</h2>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="text-lg font-medium text-gray-800 mb-2">Contacta con nuestro equipo de soporte</h3>
              <p className="text-gray-600">Estamos disponibles para ayudarte con cualquier duda o problema</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.a
                href="mailto:soporte@naturapiscis.com"
                className="bg-white p-4 rounded-lg border border-gray-200 flex flex-col items-center text-center"
                whileHover={{ y: -5, boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }}
              >
                <div className="p-3 bg-blue-50 rounded-full mb-3">
                  <Mail size={24} className="text-blue-500" />
                </div>
                <h4 className="font-medium mb-1">Email</h4>
                <p className="text-sm text-gray-600 mb-2">soporte@naturapiscis.com</p>
                <span className="text-xs text-gray-500">Respuesta en 24-48h</span>
              </motion.a>
              <motion.a
                href="tel:+525512345678"
                className="bg-white p-4 rounded-lg border border-gray-200 flex flex-col items-center text-center"
                whileHover={{ y: -5, boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }}
              >
                <div className="p-3 bg-green-50 rounded-full mb-3">
                  <Phone size={24} className="text-green-500" />
                </div>
                <h4 className="font-medium mb-1">Teléfono</h4>
                <p className="text-sm text-gray-600 mb-2">+52 55 1234 5678</p>
                <span className="text-xs text-gray-500">Lun-Vie 9:00-18:00</span>
              </motion.a>
              <motion.a
                href="#"
                className="bg-white p-4 rounded-lg border border-gray-200 flex flex-col items-center text-center"
                whileHover={{ y: -5, boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }}
              >
                <div className="p-3 bg-purple-50 rounded-full mb-3">
                  <Globe size={24} className="text-purple-500" />
                </div>
                <h4 className="font-medium mb-1">Chat en vivo</h4>
                <p className="text-sm text-gray-600 mb-2">Soporte en tiempo real</p>
                <span className="text-xs text-gray-500">Disponible ahora</span>
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Ayuda
