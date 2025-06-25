"use client";

import { motion } from "framer-motion";
import { Minus, Plus, Trash2 } from "lucide-react";

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const { id, nombre, imagen, precio, cantidad, disponible = true } = item;

  const handleIncrement = () => {
    if (disponible !== false) {
      onUpdateQuantity(id, cantidad + 1);
    }
  };

  const handleDecrement = () => {
    if (cantidad > 1) {
      onUpdateQuantity(id, cantidad - 1);
    } else {
      onRemove(id);
    }
  };

  return (
    <motion.div
      className="flex items-center p-4 bg-white rounded-lg shadow-sm mb-3 border border-gray-100"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Imagen del producto */}
      <div className="w-20 h-20 rounded-md overflow-hidden bg-blue-50 flex-shrink-0">
        <img
          src={imagen || "/placeholder.svg?height=80&width=80"}
          alt={nombre}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Información del producto */}
      <div className="ml-4 flex-grow">
        <h3 className="text-gray-800 font-medium">{nombre}</h3>
        <span className="text-gray-800 font-medium">Bs{parseFloat(precio).toFixed(2)}</span>
        {disponible === false && (
          <p className="text-red-500 text-xs mt-1">Producto no disponible</p>
        )}
      </div>

      {/* Controles de cantidad */}
      <div className="flex items-center space-x-2">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleDecrement}
          className="p-1 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
          aria-label="Disminuir cantidad"
        >
          <Minus size={16} />
        </motion.button>

        <span className="w-8 text-center font-medium text-gray-800">{cantidad}</span>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleIncrement}
          disabled={disponible === false}
          className={`p-1 rounded-full ${
            disponible !== false
              ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
          aria-label="Aumentar cantidad"
        >
          <Plus size={16} />
        </motion.button>
      </div>

      {/* Precio total y botón eliminar */}
      <div className="ml-6 flex flex-col items-end">
        <span className="font-bold text-gray-800">Bs{(precio * cantidad).toFixed(2)}</span>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onRemove(id)}
          className="mt-2 text-red-500 hover:text-red-700"
          aria-label="Eliminar del carrito"
        >
          <Trash2 size={18} />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default CartItem;
