"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { AlertTriangle, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react"

const SensorCard = ({
  title,
  value,
  unit,
  icon: Icon,
  color,
  bgColor,
  data,
  isOutOfRange,
  minValue,
  maxValue,
  trend,
  lastUpdated,
}) => {
  const [showDetails, setShowDetails] = useState(false)

  // Determinar el ícono de tendencia
  const TrendIcon = trend === "up" ? ArrowUpRight : ArrowDownRight
  const trendColor = trend === "up" ? "text-red-500" : "text-green-500"

  // Calcular el porcentaje para la barra de progreso
  const calculatePercentage = () => {
    const range = maxValue - minValue
    const position = value - minValue
    return Math.min(Math.max((position / range) * 100, 0), 100)
  }

  const percentage = calculatePercentage()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className={`bg-white overflow-hidden shadow rounded-lg ${isOutOfRange ? "ring-2 ring-red-500" : ""}`}
    >
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className={`flex-shrink-0 rounded-md p-3 ${bgColor}`}>
              <Icon className={`h-6 w-6 ${color}`} />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">{title}</p>
              <div className="flex items-center">
                <h3 className="text-xl font-semibold text-gray-900">
                  {value} {unit}
                </h3>
                {isOutOfRange && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
                    className="ml-2"
                  >
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                  </motion.div>
                )}
                <div className="flex items-center ml-2">
                  <TrendIcon className={`h-4 w-4 ${trendColor}`} />
                  <span className={`text-xs ${trendColor}`}>
                    {trend === "up" ? "+" : "-"}
                    {Math.abs((Math.random() * 2).toFixed(1))} {unit}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowDetails(!showDetails)}
            className="p-1 rounded-full hover:bg-gray-100"
          >
            <svg
              className={`h-5 w-5 text-gray-500 transform transition-transform ${showDetails ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.button>
        </div>

        {/* Barra de progreso */}
        <div className="mt-4 relative h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`absolute top-0 left-0 h-full ${isOutOfRange ? "bg-red-500" : "bg-blue-500"}`}
          />
        </div>

        <div className="mt-1 flex justify-between text-xs text-gray-500">
          <span>
            {minValue} {unit}
          </span>
          <span>
            {maxValue} {unit}
          </span>
        </div>

        {/* Última actualización */}
        <div className="mt-3 flex items-center text-xs text-gray-500">
          <Clock className="h-3 w-3 mr-1" />
          <span>Actualizado: {lastUpdated}</span>
        </div>
      </div>

      {/* Panel de detalles expandible */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: showDetails ? "auto" : 0,
          opacity: showDetails ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden bg-gray-50 border-t border-gray-100"
      >
        <div className="p-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Detalles del sensor</h4>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Rango óptimo:</span>
              <span className="font-medium">
                {minValue} - {maxValue} {unit}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Promedio 24h:</span>
              <span className="font-medium">
                {(value + (Math.random() * 2 - 1)).toFixed(1)} {unit}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Estado:</span>
              <span className={`font-medium ${isOutOfRange ? "text-red-600" : "text-green-600"}`}>
                {isOutOfRange ? "Fuera de rango" : "Normal"}
              </span>
            </div>
          </div>

          {/* Mini gráfico (simulado) */}
          <div className="mt-3 h-16 bg-white rounded border border-gray-200 p-1 flex items-end space-x-1">
            {[...Array(12)].map((_, i) => {
              const height = 30 + Math.random() * 50
              return (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`flex-1 rounded-t ${
                    height > 80 ? "bg-red-400" : height > 60 ? "bg-yellow-400" : "bg-blue-400"
                  }`}
                />
              )
            })}
          </div>
        </div>
      </motion.div>

      <div className="bg-gray-50 px-5 py-3 border-t border-gray-100">
        <div className="text-sm">
          <a href="#" className="font-medium text-blue-600 hover:text-blue-900">
            Ver historial completo
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default SensorCard
