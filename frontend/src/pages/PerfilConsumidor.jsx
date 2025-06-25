"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit,
  Save,
  CreditCard,
  Home,
  ShoppingBag,
  Heart,
  Lock,
  X,
  Shield,
  Sliders,
  ListChecks,
  Plus,
  Trash,
} from "lucide-react"

const PerfilConsumidor = () => {
  const [activeSection, setActiveSection] = useState("personal")
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    // Datos personales
    nombre: "Ana Martínez",
    email: "ana.martinez@example.com",
    telefono: "+52 123 456 7890",
    direccion: "Av. Principal 123, Ciudad del Lago",
    fechaRegistro: "10/01/2022",

    // Direcciones
    direcciones: [
      {
        id: 1,
        nombre: "Casa",
        direccion: "Av. Principal 123",
        ciudad: "Ciudad del Lago",
        codigoPostal: "12345",
        telefono: "+52 123 456 7890",
        predeterminada: true,
      },
      {
        id: 2,
        nombre: "Trabajo",
        direccion: "Calle Comercial 45",
        ciudad: "Ciudad del Lago",
        codigoPostal: "12345",
        telefono: "+52 987 654 3210",
        predeterminada: false,
      },
    ],

    // Métodos de pago
    metodosPago: [
      {
        id: 1,
        tipo: "Tarjeta de crédito",
        numero: "•••• •••• •••• 4567",
        titular: "Ana Martínez",
        expiracion: "12/25",
        predeterminado: true,
      },
      {
        id: 2,
        tipo: "PayPal",
        email: "ana.martinez@example.com",
        predeterminado: false,
      },
    ],

    // Preferencias
    preferencias: {
      notificacionesEmail: true,
      notificacionesPush: true,
      notificacionesSMS: false,
      boletinNoticias: true,
      ofertas: true,
    },

    // Seguridad
    ultimoAcceso: "Hoy, 10:30 AM",
    dispositivosConectados: [
      {
        id: 1,
        nombre: "iPhone 13",
        ubicacion: "Ciudad del Lago",
        ultimoAcceso: "Hoy, 10:30 AM",
      },
      {
        id: 2,
        nombre: "MacBook Pro",
        ubicacion: "Ciudad del Lago",
        ultimoAcceso: "Ayer, 18:45 PM",
      },
    ],
  })

  // Manejar cambios en el formulario
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  // Manejar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí iría la lógica para guardar los cambios
    setEditMode(false)
  }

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

  // Renderizar contenido según la sección activa
  const renderContent = () => {
    switch (activeSection) {
      case "personal":
        return (
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Información Personal</h3>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                  {editMode ? (
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  ) : (
                    <div className="flex items-center">
                      <User className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-gray-900">{formData.nombre}</span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
                  {editMode ? (
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  ) : (
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-gray-900">{formData.email}</span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                  {editMode ? (
                    <input
                      type="text"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  ) : (
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-gray-900">{formData.telefono}</span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dirección Principal</label>
                  {editMode ? (
                    <input
                      type="text"
                      name="direccion"
                      value={formData.direccion}
                      onChange={handleChange}
                      className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  ) : (
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-gray-900">{formData.direccion}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-500">Miembro desde: {formData.fechaRegistro}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )

      case "direcciones":
        return (
          <motion.div variants={itemVariants}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Mis Direcciones</h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm flex items-center"
              >
                <Plus className="h-4 w-4 mr-1" />
                Añadir dirección
              </motion.button>
            </div>
            <div className="space-y-4">
              {formData.direcciones.map((direccion) => (
                <motion.div
                  key={direccion.id}
                  className={`bg-gray-50 rounded-lg p-4 border ${
                    direccion.predeterminada ? "border-blue-500" : "border-gray-200"
                  }`}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center">
                        <h4 className="font-medium text-gray-900">{direccion.nombre}</h4>
                        {direccion.predeterminada && (
                          <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">
                            Predeterminada
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mt-1">{direccion.direccion}</p>
                      <p className="text-gray-600">
                        {direccion.ciudad}, {direccion.codigoPostal}
                      </p>
                      <p className="text-gray-600 mt-1">{direccion.telefono}</p>
                    </div>
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-gray-600"
                      >
                        <Edit className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-red-600"
                      >
                        <Trash className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                  {!direccion.predeterminada && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-3 text-sm text-blue-600 hover:text-blue-800"
                    >
                      Establecer como predeterminada
                    </motion.button>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )

      case "pagos":
        return (
          <motion.div variants={itemVariants}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Métodos de Pago</h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm flex items-center"
              >
                <Plus className="h-4 w-4 mr-1" />
                Añadir método de pago
              </motion.button>
            </div>
            <div className="space-y-4">
              {formData.metodosPago.map((metodo) => (
                <motion.div
                  key={metodo.id}
                  className={`bg-gray-50 rounded-lg p-4 border ${
                    metodo.predeterminado ? "border-blue-500" : "border-gray-200"
                  }`}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center">
                        <CreditCard className="h-5 w-5 text-gray-400 mr-2" />
                        <h4 className="font-medium text-gray-900">{metodo.tipo}</h4>
                        {metodo.predeterminado && (
                          <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">
                            Predeterminado
                          </span>
                        )}
                      </div>
                      {metodo.tipo === "Tarjeta de crédito" ? (
                        <>
                          <p className="text-gray-600 mt-1">{metodo.numero}</p>
                          <p className="text-gray-600">
                            {metodo.titular} • Expira: {metodo.expiracion}
                          </p>
                        </>
                      ) : (
                        <p className="text-gray-600 mt-1">{metodo.email}</p>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-gray-600"
                      >
                        <Edit className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-gray-400 hover:text-red-600"
                      >
                        <Trash className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                  {!metodo.predeterminado && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-3 text-sm text-blue-600 hover:text-blue-800"
                    >
                      Establecer como predeterminado
                    </motion.button>
                  )}
                </motion.div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <div className="flex items-start">
                <Shield className="h-5 w-5 text-blue-500 mt-0.5 mr-2" />
                <p className="text-sm text-blue-700">
                  Tu información de pago está protegida y encriptada. Nunca compartimos estos datos con terceros.
                </p>
              </div>
            </div>
          </motion.div>
        )

      case "preferencias":
        return (
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Preferencias</h3>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="font-medium text-gray-800 mb-3">Notificaciones</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="notificacionesEmail" className="text-gray-700">
                    Notificaciones por email
                  </label>
                  <div className="relative inline-block w-10 mr-2 align-middle select-none">
                    <input
                      type="checkbox"
                      id="notificacionesEmail"
                      name="notificacionesEmail"
                      checked={formData.preferencias.notificacionesEmail}
                      onChange={() => {
                        setFormData({
                          ...formData,
                          preferencias: {
                            ...formData.preferencias,
                            notificacionesEmail: !formData.preferencias.notificacionesEmail,
                          },
                        })
                      }}
                      className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                    />
                    <label
                      htmlFor="notificacionesEmail"
                      className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${
                        formData.preferencias.notificacionesEmail ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    ></label>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label htmlFor="notificacionesPush" className="text-gray-700">
                    Notificaciones push
                  </label>
                  <div className="relative inline-block w-10 mr-2 align-middle select-none">
                    <input
                      type="checkbox"
                      id="notificacionesPush"
                      name="notificacionesPush"
                      checked={formData.preferencias.notificacionesPush}
                      onChange={() => {
                        setFormData({
                          ...formData,
                          preferencias: {
                            ...formData.preferencias,
                            notificacionesPush: !formData.preferencias.notificacionesPush,
                          },
                        })
                      }}
                      className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                    />
                    <label
                      htmlFor="notificacionesPush"
                      className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${
                        formData.preferencias.notificacionesPush ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    ></label>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label htmlFor="notificacionesSMS" className="text-gray-700">
                    Notificaciones SMS
                  </label>
                  <div className="relative inline-block w-10 mr-2 align-middle select-none">
                    <input
                      type="checkbox"
                      id="notificacionesSMS"
                      name="notificacionesSMS"
                      checked={formData.preferencias.notificacionesSMS}
                      onChange={() => {
                        setFormData({
                          ...formData,
                          preferencias: {
                            ...formData.preferencias,
                            notificacionesSMS: !formData.preferencias.notificacionesSMS,
                          },
                        })
                      }}
                      className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                    />
                    <label
                      htmlFor="notificacionesSMS"
                      className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${
                        formData.preferencias.notificacionesSMS ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    ></label>
                  </div>
                </div>
              </div>

              <h4 className="font-medium text-gray-800 mt-6 mb-3">Marketing</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="boletinNoticias" className="text-gray-700">
                    Recibir boletín de noticias
                  </label>
                  <div className="relative inline-block w-10 mr-2 align-middle select-none">
                    <input
                      type="checkbox"
                      id="boletinNoticias"
                      name="boletinNoticias"
                      checked={formData.preferencias.boletinNoticias}
                      onChange={() => {
                        setFormData({
                          ...formData,
                          preferencias: {
                            ...formData.preferencias,
                            boletinNoticias: !formData.preferencias.boletinNoticias,
                          },
                        })
                      }}
                      className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                    />
                    <label
                      htmlFor="boletinNoticias"
                      className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${
                        formData.preferencias.boletinNoticias ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    ></label>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label htmlFor="ofertas" className="text-gray-700">
                    Recibir ofertas y promociones
                  </label>
                  <div className="relative inline-block w-10 mr-2 align-middle select-none">
                    <input
                      type="checkbox"
                      id="ofertas"
                      name="ofertas"
                      checked={formData.preferencias.ofertas}
                      onChange={() => {
                        setFormData({
                          ...formData,
                          preferencias: {
                            ...formData.preferencias,
                            ofertas: !formData.preferencias.ofertas,
                          },
                        })
                      }}
                      className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                    />
                    <label
                      htmlFor="ofertas"
                      className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${
                        formData.preferencias.ofertas ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    ></label>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )

      case "seguridad":
        return (
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Seguridad</h3>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="font-medium text-gray-800 mb-3">Cambiar contraseña</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña actual</label>
                  <input
                    type="password"
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nueva contraseña</label>
                  <input
                    type="password"
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar nueva contraseña</label>
                  <input
                    type="password"
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="••••••••"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
                >
                  Actualizar contraseña
                </motion.button>
              </div>

              <h4 className="font-medium text-gray-800 mt-6 mb-3">Dispositivos conectados</h4>
              <div className="space-y-3">
                <p className="text-sm text-gray-600">Último acceso: {formData.ultimoAcceso}</p>
                <div className="space-y-3">
                  {formData.dispositivosConectados.map((dispositivo) => (
                    <div
                      key={dispositivo.id}
                      className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200"
                    >
                      <div>
                        <h5 className="font-medium text-gray-800">{dispositivo.nombre}</h5>
                        <p className="text-xs text-gray-500">
                          {dispositivo.ubicacion} • Último acceso: {dispositivo.ultimoAcceso}
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-sm text-red-600 hover:text-red-800"
                      >
                        Cerrar sesión
                      </motion.button>
                    </div>
                  ))}
                </div>
              </div>

              <h4 className="font-medium text-gray-800 mt-6 mb-3">Verificación en dos pasos</h4>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-700">Protege tu cuenta con verificación en dos pasos</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Añade una capa extra de seguridad a tu cuenta requiriendo un código además de tu contraseña.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm"
                >
                  Activar
                </motion.button>
              </div>
            </div>
          </motion.div>
        )

      case "actividad":
        return (
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Actividad Reciente</h3>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="space-y-4">
                {[
                  { icon: ShoppingBag, text: "Realizaste un pedido", time: "Hoy, 10:30 AM", id: "PED-2023-003" },
                  {
                    icon: Heart,
                    text: "Añadiste un producto a favoritos",
                    time: "Ayer, 15:45 PM",
                    product: "Trucha Arcoiris",
                  },
                  { icon: User, text: "Actualizaste tu información de perfil", time: "20/04/2023, 14:20 PM" },
                  { icon: Home, text: "Añadiste una nueva dirección", time: "18/04/2023, 09:15 AM" },
                  { icon: ShoppingBag, text: "Realizaste un pedido", time: "15/04/2023, 11:30 AM", id: "PED-2023-001" },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start p-3 bg-white rounded-lg border border-gray-200">
                    <div className="p-2 rounded-full bg-blue-100 mr-3">
                      <activity.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800">
                        {activity.text}
                        {activity.id && <span className="font-medium"> #{activity.id}</span>}
                        {activity.product && <span className="font-medium"> {activity.product}</span>}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                    {activity.id && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-sm text-blue-600 hover:text-blue-800 whitespace-nowrap"
                      >
                        Ver detalles
                      </motion.button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )

      default:
        return (
          <div className="text-center py-12 text-gray-500">
            <User className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Sección en desarrollo</h3>
            <p>Esta sección está actualmente en desarrollo</p>
          </div>
        )
    }
  }

  return (
    <motion.div className="p-6 h-full overflow-auto" initial="hidden" animate="visible" variants={containerVariants}>
      <motion.div variants={itemVariants} className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Mi Perfil</h1>
          <p className="text-gray-600">Gestiona tu información personal y preferencias</p>
        </div>
        <div>
          {!editMode ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setEditMode(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
            >
              <Edit className="h-4 w-4 mr-2" />
              Editar perfil
            </motion.button>
          ) : (
            <div className="flex space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none"
              >
                <Save className="h-4 w-4 mr-2" />
                Guardar cambios
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setEditMode(false)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
              >
                <X className="h-4 w-4 mr-2" />
                Cancelar
              </motion.button>
            </div>
          )}
        </div>
      </motion.div>

      <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.aside variants={itemVariants} className="md:col-span-1">
          <nav className="space-y-2">
            <button
              onClick={() => setActiveSection("personal")}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium ${
                activeSection === "personal"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
              } w-full`}
            >
              <User className="h-5 w-5 mr-2" />
              Información Personal
            </button>
            <button
              onClick={() => setActiveSection("direcciones")}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium ${
                activeSection === "direcciones"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
              } w-full`}
            >
              <Home className="h-5 w-5 mr-2" />
              Direcciones
            </button>
            <button
              onClick={() => setActiveSection("pagos")}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium ${
                activeSection === "pagos"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
              } w-full`}
            >
              <CreditCard className="h-5 w-5 mr-2" />
              Métodos de Pago
            </button>
            <button
              onClick={() => setActiveSection("preferencias")}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium ${
                activeSection === "preferencias"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
              } w-full`}
            >
              <Sliders className="h-5 w-5 mr-2" />
              Preferencias
            </button>
            <button
              onClick={() => setActiveSection("seguridad")}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium ${
                activeSection === "seguridad"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
              } w-full`}
            >
              <Lock className="h-5 w-5 mr-2" />
              Seguridad
            </button>
            <button
              onClick={() => setActiveSection("actividad")}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium ${
                activeSection === "actividad"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
              } w-full`}
            >
              <ListChecks className="h-5 w-5 mr-2" />
              Actividad Reciente
            </button>
          </nav>
        </motion.aside>

        <motion.main variants={itemVariants} className="md:col-span-3">
          {renderContent()}
        </motion.main>
      </motion.div>
    </motion.div>
  )
}

export default PerfilConsumidor
