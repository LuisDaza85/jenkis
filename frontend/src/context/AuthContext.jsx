"use client"
import React, { createContext, useState, useEffect, useCallback } from "react"
import axios from "axios"

// Crear el contexto
export const AuthContext = createContext()

// URL base de la API
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api"

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("usuario")
    return storedUser ? JSON.parse(storedUser) : null
  })
  const [token, setToken] = useState(localStorage.getItem("token"))
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Configurar axios con el token
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`
      localStorage.setItem("token", token)
    } else {
      delete axios.defaults.headers.common["Authorization"]
      localStorage.removeItem("token")
    }
  }, [token])

  // Verificar token al cargar
  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const response = await axios.get(`${API_URL}/auth/verificar`)
        setUser(response.data.usuario)
        localStorage.setItem("usuario", JSON.stringify(response.data.usuario)) // 🔥 Guardar usuario
      } catch (error) {
        console.error("Error al verificar token:", error)
        setToken(null)
        setUser(null)
        localStorage.removeItem("usuario")
      } finally {
        setLoading(false)
      }
    }

    verifyToken()
  }, [token])

  // Función para iniciar sesión
  const login = useCallback(async (email, password) => {
    try {
      setLoading(true)
      setError(null)

      const response = await axios.post(`${API_URL}/auth/login`, { email, password })
      setToken(response.data.token)
      setUser(response.data.usuario)
      localStorage.setItem("usuario", JSON.stringify(response.data.usuario)) // 🔥 Guardar usuario
      return response.data
    } catch (error) {
      console.error("Error de login:", error)
      setError(error.response?.data?.error || "Error al iniciar sesión. Por favor, verifica tus credenciales.")
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  // Función para registrarse
  const register = useCallback(async (userData) => {
    try {
      setLoading(true)
      setError(null)

      const response = await axios.post(`${API_URL}/auth/registro`, userData)
      setToken(response.data.token)
      setUser(response.data.usuario)
      localStorage.setItem("usuario", JSON.stringify(response.data.usuario)) // 🔥 Guardar usuario
      return response.data
    } catch (error) {
      console.error("Error de registro:", error)
      setError(error.response?.data?.error || "Error al registrarse. Por favor, intenta de nuevo.")
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  // Función para cerrar sesión
  const logout = useCallback(async () => {
    try {
      if (token) {
        await axios.post(`${API_URL}/auth/logout`)
      }
    } catch (error) {
      console.error("Error al cerrar sesión:", error)
    } finally {
      setToken(null)
      setUser(null)
      setError(null)
      localStorage.removeItem("usuario") // 🔥 Borrar usuario
      localStorage.removeItem("token")   // 🔥 Borrar token
    }
  }, [token])

  // Función para actualizar el perfil
  const updateProfile = useCallback(async (profileData) => {
    try {
      setLoading(true)
      setError(null)

      const response = await axios.put(`${API_URL}/perfil`, profileData)
      setUser((prevUser) => ({
        ...prevUser,
        ...response.data,
      }))
      localStorage.setItem("usuario", JSON.stringify(response.data)) // 🔥 Actualizar usuario
      return response.data
    } catch (error) {
      console.error("Error al actualizar perfil:", error)
      setError(error.response?.data?.error || "Error al actualizar el perfil. Por favor, intenta de nuevo.")
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  // Valor del contexto
  const value = {
    user,
    token,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isProducer: user?.rol_id === 2,
    isConsumer: user?.rol_id === 3,
    isAdmin: user?.rol_id === 1,
    setError,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Hook personalizado para usar el contexto
export const useAuth = () => React.useContext(AuthContext)
