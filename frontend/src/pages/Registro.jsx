"use client"

import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "../context/AuthContext"
import { User, Mail, Phone, Eye, EyeOff, ArrowRight, ArrowLeft, Users, Building2, Fish } from "lucide-react"

const Registro = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
    telefono: "",
    rol_id: "", // 3 = consumidor por defecto
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [step, setStep] = useState(1)
  const [tipoUsuario, setTipoUsuario] = useState("consumidor")

  const { register, error, isAuthenticated, setError } = useAuth()
  const navigate = useNavigate()

  // Actualizar mensaje de error cuando cambia el error en el contexto
  useEffect(() => {
    if (error) {
      setErrorMsg(error)
    }
  }, [error])

  // Limpiar error al desmontar
  useEffect(() => {
    return () => {
      setError(null)
    }
  }, [setError])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleTipoUsuarioChange = (tipo) => {
    setTipoUsuario(tipo)
    setFormData((prev) => ({
      ...prev,
      rol_id: tipo === "productor" ? 2 : 3,
    }))
  }

  const validateStep1 = () => {
    if (!formData.nombre.trim()) {
      setErrorMsg("Por favor ingresa tu nombre")
      return false
    }
    if (!formData.email.trim()) {
      setErrorMsg("Por favor ingresa tu correo electrónico")
      return false
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setErrorMsg("Por favor ingresa un correo electrónico válido")
      return false
    }
    return true
  }

  const validateStep2 = () => {
    if (!formData.password) {
      setErrorMsg("Por favor ingresa una contraseña")
      return false
    }
    if (formData.password.length < 6) {
      setErrorMsg("La contraseña debe tener al menos 6 caracteres")
      return false
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Las contraseñas no coinciden")
      return false
    }
    return true
  }

  const nextStep = () => {
    if (step === 1 && validateStep1()) {
      setErrorMsg("")
      setStep(2)
    }
  }

  const prevStep = () => {
    setStep(1)
    setErrorMsg("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateStep2()) {
      return
    }

    setIsLoading(true)
    try {
      // Eliminar confirmPassword antes de enviar
      const { confirmPassword, ...userData } = formData
      await register(userData)
      // La redirección se maneja en el useEffect
    } catch (error) {
      console.error("Error de registro:", error)
      setErrorMsg(error.response?.data?.error || "Error al registrarse")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      {/* Status bar simulado */}
      <div className="flex justify-between items-center px-6 py-3 text-white text-sm font-medium">
        <span>19:07</span>
        <div className="flex items-center space-x-1">
          <div className="flex space-x-1">
            <div className="w-1 h-3 bg-white rounded-full"></div>
            <div className="w-1 h-3 bg-white rounded-full"></div>
            <div className="w-1 h-3 bg-white rounded-full"></div>
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
          <svg className="w-4 h-4 ml-1" fill="white" viewBox="0 0 24 24">
            <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.07 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
          </svg>
          <div className="ml-2 px-1 py-0.5 bg-white/20 rounded text-xs">67</div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 px-6 py-8">
        <motion.div
          className="max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo y título */}
          <div className="text-center mb-12">
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 bg-blue-500 rounded-full mb-6 shadow-lg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <Fish size={32} className="text-white" />
            </motion.div>

            <motion.h1
              className="text-4xl font-bold text-white mb-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              NaturaPiscis
            </motion.h1>

            <motion.p
              className="text-slate-400 text-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              Únete a nuestra comunidad acuática
            </motion.p>
          </div>

          {/* Mensaje de error */}
          <AnimatePresence>
            {errorMsg && (
              <motion.div
                className="bg-red-500/20 border border-red-500/30 text-red-200 p-4 rounded-2xl mb-6 text-sm"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {errorMsg}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  className="space-y-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Nombre Completo */}
                  <div>
                    <label className="block text-white font-medium mb-3 text-base">Nombre Completo *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User size={20} className="text-slate-400" />
                      </div>
                      <input
                        name="nombre"
                        type="text"
                        required
                        value={formData.nombre}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="Tu nombre completo"
                      />
                    </div>
                  </div>

                  {/* Correo Electrónico */}
                  <div>
                    <label className="block text-white font-medium mb-3 text-base">Correo Electrónico *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail size={20} className="text-slate-400" />
                      </div>
                      <input
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="correo@ejemplo.com"
                      />
                    </div>
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label className="block text-white font-medium mb-3 text-base">Teléfono (opcional)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Phone size={20} className="text-slate-400" />
                      </div>
                      <input
                        name="telefono"
                        type="tel"
                        value={formData.telefono}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="Tu número de teléfono"
                      />
                    </div>
                  </div>

                  {/* Tipo de Usuario */}
                  <div>
                    <label className="block text-white font-medium mb-3 text-base">Tipo de Usuario</label>
                    <div className="grid grid-cols-2 gap-3">
                      <motion.button
                        type="button"
                        onClick={() => handleTipoUsuarioChange("consumidor")}
                        className={`relative p-4 rounded-2xl border transition-all duration-200 ${
                          tipoUsuario === "consumidor"
                            ? "bg-blue-500 border-blue-500 text-white"
                            : "bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-600"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center justify-center space-x-2">
                          <Users size={20} />
                          <span className="font-medium">Consumidor</span>
                        </div>
                      </motion.button>

                      <motion.button
                        type="button"
                        onClick={() => handleTipoUsuarioChange("productor")}
                        className={`relative p-4 rounded-2xl border transition-all duration-200 ${
                          tipoUsuario === "productor"
                            ? "bg-blue-500 border-blue-500 text-white"
                            : "bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-600"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center justify-center space-x-2">
                          <Building2 size={20} />
                          <span className="font-medium">Productor</span>
                        </div>
                      </motion.button>
                    </div>
                  </div>

                  {/* Botón Continuar */}
                  <motion.button
                    type="button"
                    onClick={nextStep}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg text-lg"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Continuar</span>
                    <ArrowRight size={20} />
                  </motion.button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  className="space-y-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Contraseña */}
                  <div>
                    <label className="block text-white font-medium mb-3 text-base">Contraseña *</label>
                    <div className="relative">
                      <input
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full pl-4 pr-12 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-300"
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">Mínimo 6 caracteres</p>
                  </div>

                  {/* Confirmar Contraseña */}
                  <div>
                    <label className="block text-white font-medium mb-3 text-base">Confirmar Contraseña *</label>
                    <div className="relative">
                      <input
                        name="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        required
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full pl-4 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  {/* Términos y Condiciones */}
                  <div className="flex items-start space-x-3">
                    <input
                      id="terms"
                      name="terms"
                      type="checkbox"
                      required
                      className="mt-1 h-4 w-4 text-blue-500 focus:ring-blue-500 border-slate-600 rounded bg-slate-700"
                    />
                    <label htmlFor="terms" className="text-sm text-slate-300 leading-relaxed">
                      Acepto los{" "}
                      <Link to="/terminos" className="text-blue-400 hover:text-blue-300 underline">
                        Términos y Condiciones
                      </Link>
                    </label>
                  </div>

                  {/* Botones */}
                  <div className="flex space-x-4">
                    <motion.button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-300 font-semibold py-4 px-6 rounded-2xl transition-all duration-200 flex items-center justify-center space-x-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ArrowLeft size={20} />
                      <span>Atrás</span>
                    </motion.button>

                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      className={`flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg ${
                        isLoading ? "opacity-70 cursor-not-allowed" : ""
                      }`}
                      whileHover={{ scale: isLoading ? 1 : 1.02 }}
                      whileTap={{ scale: isLoading ? 1 : 0.98 }}
                    >
                      {isLoading ? (
                        <>
                          <motion.div
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          />
                          <span>Registrando...</span>
                        </>
                      ) : (
                        <span>Registrarse</span>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          {/* Footer */}
          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-slate-400">
              ¿Ya tienes una cuenta?{" "}
              <Link
                to="/login"
                className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
              >
                Inicia sesión
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Indicador inferior */}
      <div className="flex justify-center pb-6">
        <div className="w-32 h-1 bg-white/30 rounded-full"></div>
      </div>
    </div>
  )
}

export default Registro
