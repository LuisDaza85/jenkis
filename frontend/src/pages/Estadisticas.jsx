"use client"
import { useState, useEffect } from "react"
import axios from "axios"
import { motion } from "framer-motion"
import { BarChart3, PieChart, TrendingUp, Calendar, Filter, Download, RefreshCw } from "lucide-react"

// Componente para las estadísticas del productor
const Estadisticas = () => {
  // 🔥 Estado para las estadísticas reales desde la API
  const [stats, setStats] = useState(null);

  // 🔥 Cargar datos desde el backend
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:3001/api/estadisticas-productor");
        setStats(res.data);
      } catch (error) {
        console.error("Error al obtener estadísticas:", error);
      }
    };

    fetchStats();
  }, []);

  // ✅ Animaciones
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

  // ✅ Variables dinámicas que reemplazan los datos estáticos
  const ventasMensuales = stats?.ventasMensuales || [];
  const distribucionProductos = stats?.distribucionProductos || [];

  // ✅ Gráfico de barras
  const renderBarChart = () => {
    const maxValue = Math.max(...ventasMensuales.map((item) => item.valor), 1);

    return (
      <div className="flex h-64 items-end space-x-2 mt-4">
        {ventasMensuales.map((item, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: { delay: index * 0.05 },
            }}
          >
            <motion.div
              className="w-10 bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t-md"
              style={{
                height: `${(item.valor / maxValue) * 200}px`,
              }}
              whileHover={{ scale: 1.05 }}
            />
            <span className="text-xs mt-1 font-medium">{item.mes}</span>
          </motion.div>
        ))}
      </div>
    )
  }

  // ✅ Gráfico circular
  const renderPieChart = () => {
    let cumulativePercentage = 0

    return (
      <div className="relative w-64 h-64 mx-auto mt-4">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {distribucionProductos.map((item, index) => {
            const startAngle = cumulativePercentage * 3.6;
            cumulativePercentage += item.porcentaje;
            const endAngle = cumulativePercentage * 3.6;

            const startX = 50 + 40 * Math.cos((startAngle - 90) * (Math.PI / 180));
            const startY = 50 + 40 * Math.sin((startAngle - 90) * (Math.PI / 180));
            const endX = 50 + 40 * Math.cos((endAngle - 90) * (Math.PI / 180));
            const endY = 50 + 40 * Math.sin((endAngle - 90) * (Math.PI / 180));

            const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

            const colors = ["#3B82F6", "#06B6D4", "#10B981", "#6366F1", "#8B5CF6"];

            return (
              <motion.path
                key={index}
                d={`M 50 50 L ${startX} ${startY} A 40 40 0 ${largeArcFlag} 1 ${endX} ${endY} Z`}
                fill={colors[index % colors.length]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: index * 0.2 } }}
                whileHover={{ scale: 1.05 }}
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white bg-opacity-80 rounded-full w-20 h-20 flex items-center justify-center shadow-md">
            <span className="text-sm font-semibold text-gray-800">Productos</span>
          </div>
        </div>
      </div>
    )
  }

  // ✅ Loader mientras carga
  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  // ✅ Retorno principal
  return (
    <motion.div className="p-6 h-full overflow-auto" initial="hidden" animate="visible" variants={containerVariants}>
      {/* Título y botones */}
      <motion.div variants={itemVariants} className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Estadísticas</h1>
          <p className="text-gray-600">Visualiza el rendimiento de tu producción acuícola</p>
        </div>
        <div className="flex space-x-2">
          <motion.button
            className="px-3 py-2 bg-white border border-gray-200 rounded-lg flex items-center gap-2 text-sm hover:bg-gray-50 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Filter size={16} />
            <span>Filtrar</span>
          </motion.button>
          <motion.button
            className="px-3 py-2 bg-white border border-gray-200 rounded-lg flex items-center gap-2 text-sm hover:bg-gray-50 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Download size={16} />
            <span>Exportar</span>
          </motion.button>
          <motion.button
            className="p-2 bg-white border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCw size={16} />
          </motion.button>
        </div>
      </motion.div>

      {/* Tarjetas principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div
          variants={itemVariants}
          className="bg-white p-5 rounded-xl shadow-sm border border-gray-100"
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-gray-500 text-sm font-medium">Ventas Totales</h3>
            <div className="p-2 bg-blue-50 rounded-lg">
              <BarChart3 size={20} className="text-blue-500" />
            </div>
          </div>
          <p className="text-2xl font-bold mt-2">${stats?.ventasTotales || 0}</p>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp size={16} className="text-green-500 mr-1" />
            <span className="text-green-500 font-medium">+12.5%</span>
            <span className="text-gray-400 ml-1">vs mes anterior</span>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white p-5 rounded-xl shadow-sm border border-gray-100"
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-gray-500 text-sm font-medium">Producción Total</h3>
            <div className="p-2 bg-cyan-50 rounded-lg">
              <TrendingUp size={20} className="text-cyan-500" />
            </div>
          </div>
          <p className="text-2xl font-bold mt-2">{stats?.produccionTotal || 0} kg</p>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp size={16} className="text-green-500 mr-1" />
            <span className="text-green-500 font-medium">+8.3%</span>
            <span className="text-gray-400 ml-1">vs mes anterior</span>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white p-5 rounded-xl shadow-sm border border-gray-100"
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-gray-500 text-sm font-medium">Clientes Activos</h3>
            <div className="p-2 bg-purple-50 rounded-lg">
              <PieChart size={20} className="text-purple-500" />
            </div>
          </div>
          <p className="text-2xl font-bold mt-2">{stats?.clientesActivos || 0}</p>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp size={16} className="text-green-500 mr-1" />
            <span className="text-green-500 font-medium">+5.2%</span>
            <span className="text-gray-400 ml-1">vs mes anterior</span>
          </div>
        </motion.div>
      </div>

      {/* Gráficos de ventas y distribución */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div variants={itemVariants} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Ventas Mensuales</h3>
            <div className="flex items-center space-x-2">
              <select className="text-xs border border-gray-200 rounded-md p-1">
                <option>Este Año</option>
                <option>Año Anterior</option>
              </select>
              <Calendar size={16} className="text-gray-400" />
            </div>
          </div>
          {renderBarChart()}
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Distribución de Productos</h3>
            <div className="flex items-center space-x-2">
              <select className="text-xs border border-gray-200 rounded-md p-1">
                <option>Por Ventas</option>
                <option>Por Cantidad</option>
              </select>
            </div>
          </div>
          {renderPieChart()}
          <div className="grid grid-cols-2 gap-2 mt-4">
            {distribucionProductos.map((item, index) => (
              <div key={index} className="flex items-center text-sm">
                <div
                  className="w-3 h-3 rounded-full mr-2"
                  style={{ backgroundColor: ["#3B82F6", "#06B6D4", "#10B981", "#6366F1", "#8B5CF6"][index % 5] }}
                />
                <span className="text-gray-700">{item.producto}</span>
                <span className="ml-auto font-medium">{item.porcentaje}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Estadisticas
