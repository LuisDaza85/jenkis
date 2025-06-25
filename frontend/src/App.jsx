"use client"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider, useAuth } from "./context/AuthContext"

// Páginas públicas
import Login from "./pages/Login"
import Registro from "./pages/Registro"
import WelcomeMenu from "./components/WelcomeMenu"

// Dashboard Productor
import DashboardProductor from "./pages/DashboardProductor"
import Monitoring from "./pages/Monitoring"
import Pedidos from "./pages/Pedidos"
import Inventario from "./pages/Inventario"
import Estadisticas from "./pages/Estadisticas"
import Mensajes from "./pages/Mensajes"
import Notificaciones from "./pages/Notificaciones"
import PerfilProductor from "./pages/PerfilProductor"
import Ajustes from "./pages/Ajustes"
import Ayuda from "./pages/Ayuda"

// Dashboard Consumidor
import DashboardConsumidor from "./pages/DashboardConsumidor"
import Inicio from "./pages/Inicio"
import Tienda from "./pages/Tienda"
import Carrito from "./pages/Carrito"
import MisPedidos from "./pages/MisPedidos"
import PerfilConsumidor from "./pages/PerfilConsumidor"
import AyudaConsumidor from "./pages/AyudaConsumidor"

// Componente de protección de rutas
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.rol_id)) {
    return user.rol_id === 2
      ? <Navigate to="/dashboard-productor" />
      : <Navigate to="/dashboard" />
  }

  return children
}

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<WelcomeMenu />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

          {/* Dashboard Consumidor */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={[3]}>
                <DashboardConsumidor />
              </ProtectedRoute>
            }
          >
            <Route index element={<Inicio />} />
            <Route path="tienda" element={<Tienda />} />
            <Route path="carrito" element={<Carrito />} />
            <Route path="mis-pedidos" element={<MisPedidos />} />
            <Route path="perfil" element={<PerfilConsumidor />} />
            {/* Corregido: sin la barra al inicio */}
            <Route path="productor/:id" element={<PerfilProductor />} />
            <Route path="ayuda" element={<AyudaConsumidor />} />
          </Route>

          {/* Dashboard Productor */}
          <Route
            path="/dashboard-productor"
            element={
              <ProtectedRoute allowedRoles={[2]}>
                <DashboardProductor />
              </ProtectedRoute>
            }
          >
            <Route index element={<Monitoring />} />
            <Route path="pedidos" element={<Pedidos />} />
            <Route path="inventario" element={<Inventario />} />
            <Route path="estadisticas" element={<Estadisticas />} />
            <Route path="mensajes" element={<Mensajes />} />
            <Route path="notificaciones" element={<Notificaciones />} />
            <Route path="perfil" element={<PerfilProductor />} />
            <Route path="ajustes" element={<Ajustes />} />
            <Route path="ayuda" element={<Ayuda />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
