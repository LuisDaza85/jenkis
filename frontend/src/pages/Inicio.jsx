"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  ShoppingBag,
  Clock,
  Star,
  ChevronRight,
  Fish,
  Droplets,
  Truck,
  Award,
  ShoppingCart,
  Heart,
  Eye,
} from "lucide-react"
import axios from 'axios';


const Inicio = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [userName, setUserName] = useState("Usuario");


  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productosRes, pedidosRes, perfilRes] = await Promise.all([
          axios.get("http://localhost:3001/api/productos/destacados"),
          axios.get("http://localhost:3001/api/pedidos/recientes", { withCredentials: true }),
          axios.get("http://localhost:3001/api/perfil", { withCredentials: true })
        ]);
  
        setFeaturedProducts(productosRes.data);
        setRecentOrders(pedidosRes.data);
        setUserName(perfilRes.data.nombre); // ✅ Aquí guardamos el nombre real
      } catch (error) {
        console.error("Error al cargar datos:", error);
      } finally {
        setLoading(false);
      }
    };
  
    fetchData();
  }, []);
  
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

  return (
    <motion.div className="p-6 h-full overflow-auto" initial="hidden" animate="visible" variants={containerVariants}>
      {/* Banner de bienvenida */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl shadow-md overflow-hidden mb-6"
      >
        <div className="px-6 py-8 md:px-8 md:flex md:items-center md:justify-between">
          <div>
          <h2 className="text-2xl font-bold text-white">Bienvenido, {userName}</h2>

            <p className="mt-1 text-blue-100">Descubre los mejores productos acuícolas frescos</p>
          </div>
          <div className="mt-4 md:mt-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-blue-600 bg-white hover:bg-blue-50"
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              Explorar Productos
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Características principales */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Fish, title: "Productos Frescos", description: "Directamente de productores locales", color: "blue" },
          {
            icon: Droplets,
            title: "Cultivo Sostenible",
            description: "Respetuoso con el medio ambiente",
            color: "cyan",
          },
          { icon: Truck, title: "Entrega Rápida", description: "A tu puerta en 24-48 horas", color: "green" },
          { icon: Award, title: "Calidad Garantizada", description: "Productos certificados", color: "purple" },
        ].map((feature, index) => (
          <motion.div
            key={index}
            className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-start"
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { delay: index * 0.1 },
            }}
          >
            <div
              className={`p-2 rounded-lg mr-3 bg-${feature.color}-100 text-${feature.color}-600`}
              style={{
                backgroundColor:
                  feature.color === "blue"
                    ? "#EFF6FF"
                    : feature.color === "cyan"
                      ? "#ECFEFF"
                      : feature.color === "green"
                        ? "#ECFDF5"
                        : "#F5F3FF",
                color:
                  feature.color === "blue"
                    ? "#2563EB"
                    : feature.color === "cyan"
                      ? "#06B6D4"
                      : feature.color === "green"
                        ? "#10B981"
                        : "#8B5CF6",
              }}
            >
              <feature.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">{feature.title}</h3>
              <p className="text-xs text-gray-500">{feature.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Productos destacados */}
      <motion.div variants={itemVariants} className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Productos Destacados</h2>
          <motion.a
            href="#"
            className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
            whileHover={{ x: 5 }}
          >
            Ver todos
            <ChevronRight className="h-4 w-4 ml-1" />
          </motion.a>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm h-64 animate-pulse">
                <div className="h-40 bg-gray-200 rounded-t-lg"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <motion.div
                key={product.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100"
                whileHover={{ y: -5 }}
              >
                <div className="relative">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <motion.button whileHover={{ scale: 1.1 }} wh />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 backdrop-blur-sm text-gray-700 hover:text-red-500"
                  >
                    <Heart className="h-5 w-5" />
                  </motion.button>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm text-gray-600">{product.rating}</span>
                    </div>
                  </div>
                  <p className="mt-1 text-sm text-gray-500 line-clamp-2">{product.description}</p>
                  <div className="mt-2 flex items-center text-xs text-gray-500">
                    <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">{product.category}</span>
                    <span className="mx-2">•</span>
                    <span>{product.producer}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700"
                    >
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Añadir
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Pedidos recientes y actividad */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          variants={itemVariants}
          className="md:col-span-2 bg-white rounded-lg shadow-sm p-5 border border-gray-100"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Pedidos Recientes</h2>
          {loading ? (
            <div className="space-y-4">
              {[...Array(2)].map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse flex items-center justify-between p-3 border border-gray-100 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                    <div>
                      <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-16"></div>
                    </div>
                  </div>
                  <div className="h-6 bg-gray-200 rounded w-20"></div>
                </div>
              ))}
            </div>
          ) : recentOrders.length > 0 ? (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <motion.div
                  key={order.id}
                  className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <ShoppingBag className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{order.id}</h3>
                      <p className="text-xs text-gray-500">
                        {order.date} • {order.items} productos
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        order.status === "Entregado" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="font-medium">Bs {Number(order.total).toFixed(2)}</span>
                  </div>
                </motion.div>
              ))}
              <motion.a
                href="#"
                className="block text-center text-sm text-blue-600 hover:text-blue-800 mt-4"
                whileHover={{ y: -2 }}
              >
                Ver historial completo
              </motion.a>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <ShoppingBag className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p>No tienes pedidos recientes</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
              >
                Explorar productos
              </motion.button>
            </div>
          )}
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm p-5 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Actividad Reciente</h2>
          <div className="space-y-4">
            {[
              { icon: Eye, text: "Viste Tilapia Fresca", time: "Hace 2 horas", color: "blue" },
              { icon: Heart, text: "Añadiste Trucha a favoritos", time: "Hace 1 día", color: "red" },
              { icon: ShoppingCart, text: "Añadiste Camarón al carrito", time: "Hace 2 días", color: "green" },
              { icon: Clock, text: "Revisaste tu historial", time: "Hace 3 días", color: "purple" },
            ].map((activity, index) => (
              <motion.div
                key={index}
                className="flex items-start"
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  transition: { delay: index * 0.1 },
                }}
              >
                <div
                  className={`p-2 rounded-full mr-3`}
                  style={{
                    backgroundColor:
                      activity.color === "blue"
                        ? "#EFF6FF"
                        : activity.color === "red"
                          ? "#FEF2F2"
                          : activity.color === "green"
                            ? "#ECFDF5"
                            : "#F5F3FF",
                    color:
                      activity.color === "blue"
                        ? "#2563EB"
                        : activity.color === "red"
                          ? "#EF4444"
                          : activity.color === "green"
                            ? "#10B981"
                            : "#8B5CF6",
                  }}
                >
                  <activity.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm text-gray-800">{activity.text}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Inicio
