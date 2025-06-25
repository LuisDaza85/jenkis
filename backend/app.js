// Servidor principal para NaturaPiscis (PostgreSQL)

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const apiRoutes = require("./api-routes");
const authRoutes = require("./api-auth-routes");
const db = require("./db-connection");
require("dotenv").config();

// Crear la aplicación Express
const app = express();
const PORT = process.env.PORT || 3001;

// Servir archivos subidos
app.use('/uploads', express.static('uploads'));

// Middleware CORS
app.use(cors({
  origin: "http://localhost:5173", // ✅ Asegúrate de usar el puerto correcto de tu frontend
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Middleware para parsear JSON y URL-encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware para logging HTTP
app.use(morgan("dev"));

// Middleware para depuración de peticiones
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  console.log("Body:", req.body);
  next();
});

// Servir archivos estáticos desde /public
app.use(express.static(path.join(__dirname, "public")));

// Rutas públicas de autenticación
app.use("/api/auth", authRoutes);

// Rutas protegidas y públicas de la API principal
app.use("/api", apiRoutes);

// Ruta raíz de prueba
app.get("/", (req, res) => {
  res.json({ message: "API de NaturaPiscis funcionando correctamente" });
});

// Middleware para manejar errores generales
app.use((err, req, res, next) => {
  console.error("Error en la aplicación:", err.stack);
  res.status(500).json({
    error: "Error interno del servidor",
    message: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// Función para iniciar el servidor
async function startServer() {
  try {
    const connected = await db.testConnection();
    if (connected) {
      app.listen(PORT, () => {
        console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
        console.log(`Entorno: ${process.env.NODE_ENV || "development"}`);
      });
    } else {
      console.error("No se pudo iniciar el servidor debido a problemas con la base de datos");
    }
  } catch (error) {
    console.error("Error al iniciar el servidor:", error);
  }
}

startServer();
