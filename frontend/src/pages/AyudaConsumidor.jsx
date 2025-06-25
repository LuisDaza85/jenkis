// src/pages/AyudaConsumidor.jsx
"use client"

const AyudaConsumidor = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-700 mb-4">Centro de Ayuda</h1>
      <p className="text-gray-700">
        Bienvenido al Centro de Ayuda de NaturaPiscis. Aquí podrás encontrar respuestas a tus preguntas frecuentes.
      </p>
      <ul className="list-disc list-inside mt-4 text-gray-600">
        <li>¿Cómo realizar un pedido?</li>
        <li>¿Cómo contactar a un productor?</li>
        <li>¿Cómo gestionar tus pedidos y favoritos?</li>
        <li>¿Cómo actualizar tu información de perfil?</li>
      </ul>
    </div>
  )
}

export default AyudaConsumidor
