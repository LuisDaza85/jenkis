"use client"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
  Fish,
  Menu,
  X,
  LogIn,
  UserPlus,
  ShoppingBag,
  Anchor,
  Waves,
  Ship,
  MessageCircle,
  Phone,
  Star,
  ArrowRight,
} from "lucide-react"
import axios from "axios"

// Componente de partículas de agua mejorado
const WaterParticles = () => {
  const particlesRef = useRef([])
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const newParticles = []
    for (let i = 0; i < 25; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 6 + 3,
        speedX: (Math.random() - 0.5) * 0.8,
        speedY: (Math.random() - 0.5) * 0.8,
        opacity: Math.random() * 0.6 + 0.2,
      })
    }
    setParticles(newParticles)

    const animateParticles = () => {
      setParticles((prevParticles) =>
        prevParticles.map((particle) => {
          let newX = particle.x + particle.speedX
          let newY = particle.y + particle.speedY

          if (newX <= 0 || newX >= window.innerWidth) {
            particle.speedX *= -1
            newX = particle.x + particle.speedX
          }
          if (newY <= 0 || newY >= window.innerHeight) {
            particle.speedY *= -1
            newY = particle.y + particle.speedY
          }

          return {
            ...particle,
            x: newX,
            y: newY,
          }
        }),
      )
    }

    const interval = setInterval(animateParticles, 60)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-br from-blue-300 to-cyan-400"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            opacity: particle.opacity,
            filter: "blur(0.5px)",
            boxShadow: "0 0 10px rgba(59, 130, 246, 0.3)",
          }}
          animate={{
            x: particle.x,
            y: particle.y,
            transition: { duration: 0.06, ease: "linear" },
          }}
        />
      ))}
    </div>
  )
}

// Componente de ondas mejorado
const WaterWaves = () => {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-40 overflow-hidden z-10">
      <motion.div
        className="absolute bottom-0 left-0 right-0"
        initial={{ y: 120 }}
        animate={{ y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <svg
          className="w-full h-auto"
          viewBox="0 0 1440 320"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="wave1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.4)" />
              <stop offset="100%" stopColor="rgba(37, 99, 235, 0.6)" />
            </linearGradient>
            <linearGradient id="wave2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.6)" />
              <stop offset="100%" stopColor="rgba(29, 78, 216, 0.8)" />
            </linearGradient>
            <linearGradient id="wave3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(37, 99, 235, 0.8)" />
              <stop offset="100%" stopColor="rgba(29, 78, 216, 1)" />
            </linearGradient>
          </defs>

          <motion.path
            fill="url(#wave1)"
            d="M0,192L48,176C96,160,192,128,288,128C384,128,480,160,576,186.7C672,213,768,235,864,229.3C960,224,1056,192,1152,176C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            animate={{
              d: [
                "M0,192L48,176C96,160,192,128,288,128C384,128,480,160,576,186.7C672,213,768,235,864,229.3C960,224,1056,192,1152,176C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,138.7C672,128,768,160,864,186.7C960,213,1056,235,1152,229.3C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,192L48,176C96,160,192,128,288,128C384,128,480,160,576,186.7C672,213,768,235,864,229.3C960,224,1056,192,1152,176C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              ],
            }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 12, ease: "easeInOut" }}
          />

          <motion.path
            fill="url(#wave2)"
            d="M0,256L48,261.3C96,267,192,277,288,261.3C384,245,480,203,576,197.3C672,192,768,224,864,213.3C960,203,1056,149,1152,138.7C1248,128,1344,160,1392,176L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            animate={{
              d: [
                "M0,256L48,261.3C96,267,192,277,288,261.3C384,245,480,203,576,197.3C672,192,768,224,864,213.3C960,203,1056,149,1152,138.7C1248,128,1344,160,1392,176L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,224L48,229.3C96,235,192,245,288,240C384,235,480,213,576,202.7C672,192,768,192,864,208C960,224,1056,256,1152,261.3C1248,267,1344,245,1392,234.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,256L48,261.3C96,267,192,277,288,261.3C384,245,480,203,576,197.3C672,192,768,224,864,213.3C960,203,1056,149,1152,138.7C1248,128,1344,160,1392,176L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              ],
            }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 10, ease: "easeInOut", delay: 0.5 }}
          />

          <motion.path
            fill="url(#wave3)"
            d="M0,288L48,272C96,256,192,224,288,213.3C384,203,480,213,576,229.3C672,245,768,267,864,272C960,277,1056,267,1152,234.7C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            animate={{
              d: [
                "M0,288L48,272C96,256,192,224,288,213.3C384,203,480,213,576,229.3C672,245,768,267,864,272C960,277,1056,267,1152,234.7C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,256L48,250.7C96,245,192,235,288,224C384,213,480,203,576,202.7C672,203,768,213,864,229.3C960,245,1056,267,1152,266.7C1248,267,1344,245,1392,234.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,288L48,272C96,256,192,224,288,213.3C384,203,480,213,576,229.3C672,245,768,267,864,272C960,277,1056,267,1152,234.7C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              ],
            }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 8, ease: "easeInOut", delay: 1 }}
          />
        </svg>
      </motion.div>
    </div>
  )
}

// Logo animado mejorado
const AnimatedLogo = () => {
  return (
    <motion.div
      className="flex items-center cursor-pointer"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div
        className="relative w-12 h-12 mr-3 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center overflow-hidden shadow-lg"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <motion.div
          className="absolute"
          animate={{
            y: [-2, 2, -2],
            rotate: [-5, 5, -5],
          }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3, ease: "easeInOut" }}
        >
          <Fish size={26} className="text-white drop-shadow-sm" />
        </motion.div>
        <motion.div
          className="absolute inset-0 bg-blue-300 opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2.5, ease: "easeInOut" }}
          style={{ borderRadius: "100%" }}
        />
      </motion.div>
      <motion.div className="text-2xl font-bold text-white flex items-center">
        <motion.span
          animate={{
            color: ["#ffffff", "#e0f2fe", "#ffffff"],
          }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4, ease: "easeInOut" }}
        >
          Natura
        </motion.span>
        <motion.span
          className="text-blue-200 ml-0.5"
          animate={{
            color: ["#bfdbfe", "#93c5fd", "#bfdbfe"],
          }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4, ease: "easeInOut" }}
        >
          Piscis
        </motion.span>
      </motion.div>
    </motion.div>
  )
}

// Componente principal mejorado
const WelcomeHome = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/productos/destacados`,
        )
        setFeaturedProducts(response.data.slice(0, 3))
        setLoading(false)
      } catch (err) {
        console.error("Error al obtener productos destacados:", err)
        setError("No se pudieron cargar los productos destacados")
        setLoading(false)

        setFeaturedProducts([
          { id: 1, nombre: "Trucha Arcoíris", precio: 8.99, imagen: "/rainbow-trout-leap.png" },
          { id: 2, nombre: "Tilapia Fresca", precio: 7.5, imagen: "/pan-seared-tilapia.png" },
          { id: 3, nombre: "Salmón Orgánico", precio: 12.99, imagen: "/leaping-salmon-river.png" },
        ])
      }
    }

    fetchFeaturedProducts()
  }, [])

  const handleExploreProducts = () => {
    if (!isAuthenticated) {
      navigate("/login")
      return
    }

    if (user?.rol_id === 3) {
      navigate("/dashboard-consumidor")
    } else if (user?.rol_id === 2) {
      navigate("/dashboard-productor")
    } else if (user?.rol_id === 1) {
      navigate("/dashboard-admin")
    } else {
      navigate("/dashboard")
    }
  }

  const handleLogin = () => {
    navigate("/login")
  }

  const menuItems = [
    { name: "Inicio", icon: <Anchor size={18} />, href: "#inicio" },
    { name: "Productos", icon: <ShoppingBag size={18} />, href: "#productos" },
    { name: "Servicios", icon: <Ship size={18} />, href: "#servicios" },
    { name: "Tecnología", icon: <Waves size={18} />, href: "#tecnologia" },
    { name: "Contacto", icon: <MessageCircle size={18} />, href: "#contacto" },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Fondo degradado mejorado */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 z-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 via-transparent to-transparent z-0" />

      {/* Partículas de agua */}
      <WaterParticles />

      {/* Header mejorado */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="backdrop-blur-xl bg-blue-900/30 border-b border-blue-400/20 shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <AnimatedLogo />

              {/* Menú principal mejorado */}
              <nav className="hidden lg:flex items-center space-x-8">
                {menuItems.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    className="text-blue-100 hover:text-white flex items-center space-x-2 relative group py-2 px-3 rounded-lg transition-all duration-200"
                    whileHover={{ scale: 1.05, y: -1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <span className="opacity-80 group-hover:opacity-100">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                    <motion.span
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-300 to-cyan-300 group-hover:w-full rounded-full"
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                ))}
              </nav>

              {/* Botones de acción mejorados */}
              <div className="hidden lg:flex items-center space-x-4">
                {!isAuthenticated ? (
                  <>
                    <motion.button
                      className="px-6 py-2.5 text-blue-100 hover:text-white flex items-center space-x-2 rounded-lg hover:bg-blue-800/30 transition-all duration-200"
                      whileHover={{ scale: 1.05, y: -1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleLogin}
                    >
                      <LogIn size={18} />
                      <span className="font-medium">Iniciar sesión</span>
                    </motion.button>
                    <motion.button
                      className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg flex items-center space-x-2 shadow-lg font-medium"
                      whileHover={{ scale: 1.05, y: -1, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate("/registro")}
                    >
                      <UserPlus size={18} />
                      <span>Registrarse</span>
                    </motion.button>
                  </>
                ) : (
                  <motion.button
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg flex items-center space-x-2 shadow-lg font-medium"
                    whileHover={{ scale: 1.05, y: -1, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(user.rol_id === 3 ? "/dashboard" : "/dashboard-productor")}
                  >
                    <span>Mi Dashboard</span>
                    <ArrowRight size={18} />
                  </motion.button>
                )}
              </div>

              {/* Botón menú móvil mejorado */}
              <motion.button
                className="lg:hidden text-white p-2 rounded-lg hover:bg-blue-800/30 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <motion.div animate={{ rotate: isMenuOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Menú móvil mejorado */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 h-full w-80 bg-gradient-to-b from-blue-800 to-blue-900 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <div className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-white text-lg font-semibold">Menú</h3>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 rounded-lg hover:bg-blue-700/50 transition-colors"
                  >
                    <X size={24} className="text-white" />
                  </motion.button>
                </div>

                <nav className="flex-1">
                  <ul className="space-y-2">
                    {menuItems.map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <a
                          href={item.href}
                          className="flex items-center space-x-3 text-white py-3 px-4 rounded-xl hover:bg-blue-700/50 transition-all duration-200 group"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <span className="opacity-80 group-hover:opacity-100">{item.icon}</span>
                          <span className="font-medium">{item.name}</span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-auto space-y-3">
                  {!isAuthenticated ? (
                    <>
                      <motion.button
                        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center space-x-2 font-medium transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleLogin}
                      >
                        <LogIn size={18} />
                        <span>Iniciar sesión</span>
                      </motion.button>
                      <motion.button
                        className="w-full py-3 px-4 bg-white hover:bg-gray-100 text-blue-600 rounded-xl flex items-center justify-center space-x-2 font-medium transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setIsMenuOpen(false)
                          navigate("/registro")
                        }}
                      >
                        <UserPlus size={18} />
                        <span>Registrarse</span>
                      </motion.button>
                    </>
                  ) : (
                    <motion.button
                      className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center space-x-2 font-medium transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setIsMenuOpen(false)
                        navigate(user.rol_id === 3 ? "/dashboard" : "/dashboard-productor")
                      }}
                    >
                      <span>Mi Dashboard</span>
                      <ArrowRight size={18} />
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contenido principal mejorado */}
      <main className="relative z-10 pt-32 pb-32 min-h-screen flex flex-col justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Título principal mejorado */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.h1
                className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Bienvenido a{" "}
                <motion.span
                  className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-cyan-200 to-blue-300"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  style={{
                    backgroundSize: "200% 200%",
                  }}
                >
                  NaturaPiscis
                </motion.span>
              </motion.h1>

              <motion.div
                className="flex items-center justify-center space-x-2 mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                  >
                    <Star size={20} className="text-yellow-400 fill-current" />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Subtítulo mejorado */}
            <motion.p
              className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Descubre los mejores productos de acuicultura sostenible, directamente de productores locales a tu mesa.
              <span className="text-cyan-200 font-medium"> Calidad premium, frescura garantizada.</span>
            </motion.p>

            {/* Botones principales mejorados */}
            <motion.div
              className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl flex items-center justify-center space-x-3 shadow-xl text-lg font-semibold min-w-[200px]"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px -10px rgba(59, 130, 246, 0.4)",
                  y: -2,
                }}
                whileTap={{ scale: 0.95 }}
                onClick={handleExploreProducts}
              >
                <ShoppingBag size={22} />
                <span>Explorar Productos</span>
                <motion.div
                  className="opacity-0 group-hover:opacity-100"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                >
                  <ArrowRight size={20} />
                </motion.div>
              </motion.button>

              {!isAuthenticated && (
                <motion.button
                  className="group px-8 py-4 bg-transparent border-2 border-white/80 text-white rounded-xl flex items-center justify-center space-x-3 hover:bg-white hover:text-blue-600 transition-all duration-300 text-lg font-semibold min-w-[200px] backdrop-blur-sm"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 40px -10px rgba(255, 255, 255, 0.2)",
                    y: -2,
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogin}
                >
                  <LogIn size={22} />
                  <span>Iniciar Sesión</span>
                </motion.button>
              )}
            </motion.div>

            {/* Productos destacados mejorados */}
            <motion.div
              className="mt-20"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="text-center mb-12">
                <motion.h2
                  className="text-3xl md:text-4xl font-bold text-white mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                >
                  Productos Destacados
                </motion.h2>
                <motion.p
                  className="text-blue-200 text-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                  Los favoritos de nuestros clientes
                </motion.p>
              </div>

              {loading ? (
                <div className="flex justify-center">
                  <motion.div
                    className="w-16 h-16 border-4 border-blue-200 border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  />
                </div>
              ) : error ? (
                <motion.div
                  className="bg-red-500/20 border border-red-400/30 rounded-xl p-6 backdrop-blur-sm"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <p className="text-red-200">{error}</p>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                  {featuredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      className="group bg-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-blue-400/20 hover:border-blue-300/40 transition-all duration-300"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                      whileHover={{
                        y: -8,
                        boxShadow: "0 25px 50px -10px rgba(0, 0, 0, 0.3)",
                        scale: 1.02,
                      }}
                    >
                      <div className="flex flex-col items-center text-center">
                        <motion.div
                          className="w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-400/30 to-cyan-400/30 p-3 mb-6 flex items-center justify-center overflow-hidden shadow-lg"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                          <img
                            src={product.imagen || `/placeholder.svg?height=100&width=100&query=${product.nombre}`}
                            alt={product.nombre}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </motion.div>

                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors">
                          {product.nombre}
                        </h3>

                        <motion.div className="text-2xl font-bold text-cyan-300 mb-4" whileHover={{ scale: 1.1 }}>
                          ${product.precio}/kg
                        </motion.div>

                        <motion.button
                          className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl flex items-center justify-center space-x-2 font-medium shadow-lg group-hover:shadow-xl transition-all duration-300"
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleExploreProducts}
                        >
                          <ShoppingBag size={18} />
                          <span>Ver detalles</span>
                          <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </main>

      {/* Ondas animadas */}
      <WaterWaves />

      {/* Botón de contacto flotante mejorado */}
      <motion.div
        className="fixed bottom-8 right-8 z-20"
        initial={{ opacity: 0, scale: 0.5, y: 100 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6, type: "spring", stiffness: 300 }}
      >
        <motion.button
          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full p-4 shadow-2xl flex items-center justify-center group"
          whileHover={{
            scale: 1.15,
            rotate: 10,
            boxShadow: "0 20px 40px -10px rgba(59, 130, 246, 0.4)",
          }}
          whileTap={{ scale: 0.9 }}
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            y: {
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            },
          }}
        >
          <Phone size={24} />
          <motion.div
            className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [1, 0.7, 1],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </motion.button>
      </motion.div>
    </div>
  )
}

export default WelcomeHome
