"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag, Check } from "lucide-react";
import CartItem from "../components/CartItem";
import {
  obtenerCarrito,
  actualizarCantidadCarrito,
  eliminarDelCarrito,
  crearPedido,
} from "../services/carritoService";

const Carrito = () => {
  const [cartItems, setCartItems] = useState([]);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Datos de envío simulados (para producción debes obtener del usuario)
  const direccion_id = 1;
  const metodo_pago_id = paymentMethod === "card" ? 1 : 2;

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await obtenerCarrito();
        setCartItems(data?.items || []);
      } catch (error) {
        console.error("Error al cargar el carrito:", error);
      }
    };
    fetchCart();
  }, []);

  const updateQuantity = async (id, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await actualizarCantidadCarrito(id, newQuantity);
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, cantidad: newQuantity } : item))
      );
    } catch (error) {
      console.error("Error actualizando cantidad:", error);
    }
  };

  const removeItem = async (id) => {
    try {
      await eliminarDelCarrito(id);
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Error eliminando producto:", error);
    }
  };

  const subtotal = cartItems.reduce((total, item) => total + item.precio * item.cantidad, 0);
  const shipping = shippingMethod === "express" ? 4.99 : 2.99;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    if (checkoutStep < 2) {
      setCheckoutStep((prev) => prev + 1);
    } else {
      setIsProcessing(true);
      try {
        const pedido = {
          direccion_id,
          metodo_pago_id,
          metodo_envio: shippingMethod,
          items: cartItems.map((item) => ({
            id: item.producto_id || item.id,
            cantidad: item.cantidad,
            precio: item.precio,
          })),
          subtotal,
          costo_envio: shipping,
          total,
          notas: "Pedido generado desde Carrito.jsx",
        };
        await crearPedido(pedido);
        setIsComplete(true);
        setCartItems([]);
      } catch (err) {
        alert("Error al registrar el pedido");
        console.error(err);
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const renderCheckoutStep = () => {
    switch (checkoutStep) {
      case 0:
        return (
          <motion.div variants={item}>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-800">Mi Carrito</h1>
              <span className="text-gray-600">{cartItems.length} productos</span>
            </div>
            {cartItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  {cartItems.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeItem}
                    />
                  ))}
                </div>
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h2 className="text-lg font-bold text-gray-800 mb-4">Resumen del Pedido</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">Bs{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Envío</span>
                      <span className="font-medium">Bs{shipping.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between font-bold text-gray-800">
                      <span>Total</span>
                      <span>Bs{total.toFixed(2)}</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleCheckout}
                      className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      Proceder al Pago
                    </motion.button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="mx-auto h-16 w-16 text-gray-400 mb-4">
                  <ShoppingBag className="h-full w-full" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Tu carrito está vacío</h3>
                <p className="text-gray-500 mb-6">Parece que aún no has añadido productos a tu carrito</p>
              </div>
            )}
          </motion.div>
        );

      case 1:
        return (
          <motion.div variants={item} className="max-w-xl mx-auto">
            <div className="flex items-center mb-6">
              <button onClick={() => setCheckoutStep(0)} className="mr-3 p-2 rounded-full hover:bg-gray-100">
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-2xl font-bold text-gray-800">Información de Envío</h1>
            </div>
            <form className="space-y-4">
              <input className="w-full p-2 border rounded-md" type="text" placeholder="Nombre Completo" required />
              <input className="w-full p-2 border rounded-md" type="text" placeholder="Dirección" required />
              <div className="grid grid-cols-2 gap-4">
                <input className="w-full p-2 border rounded-md" type="text" placeholder="Ciudad" required />
                <input className="w-full p-2 border rounded-md" type="text" placeholder="Código Postal" required />
              </div>
              <input className="w-full p-2 border rounded-md" type="tel" placeholder="Teléfono" required />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={handleCheckout}
                className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700"
              >
                Continuar con el Pago
              </motion.button>
            </form>
          </motion.div>
        );

      case 2:
        return (
          <motion.div variants={item} className="max-w-xl mx-auto">
            <div className="flex items-center mb-6">
              <button onClick={() => setCheckoutStep(1)} className="mr-3 p-2 rounded-full hover:bg-gray-100">
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-2xl font-bold text-gray-800">Método de Pago</h1>
            </div>
            <div className="space-y-4">
              <label className="block">
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                <span className="ml-2">Tarjeta de crédito</span>
              </label>
              <label className="block">
                <input
                  type="radio"
                  value="efectivo"
                  checked={paymentMethod === "efectivo"}
                  onChange={() => setPaymentMethod("efectivo")}
                />
                <span className="ml-2">Pago contra entrega</span>
              </label>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isProcessing}
                onClick={handleCheckout}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700"
              >
                {isProcessing ? "Procesando..." : "Confirmar Pedido"}
              </motion.button>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  const renderOrderComplete = () => (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl mx-auto text-center">
      <motion.div variants={item} className="bg-white rounded-xl shadow-md p-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={32} className="text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">¡Pedido Completado!</h1>
        <p className="text-gray-600 mb-6">Tu pedido ha sido procesado correctamente</p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700"
          onClick={() => window.location.href = "/tienda"}
        >
          Volver a la Tienda
        </motion.button>
      </motion.div>
    </motion.div>
  );

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {isComplete ? renderOrderComplete() : renderCheckoutStep()}
    </motion.div>
  );
};

export default Carrito;
