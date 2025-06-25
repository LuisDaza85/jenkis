// auth-middleware.js - Middleware de autenticación para NaturaPiscis (PostgreSQL)

const jwt = require("jsonwebtoken");
const db = require("./db-connection");

// Middleware para verificar si el usuario está autenticado
const isAuthenticated = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "No autorizado" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "naturapiscis_secret_key");

    // Buscar el usuario en la base de datos
    const usuarios = await db.query(
      "SELECT u.id, u.nombre, u.email, u.rol_id, r.nombre as rol FROM usuarios u JOIN roles r ON u.rol_id = r.id WHERE u.id = $1",
      [decoded.id]
    );

    if (!usuarios.length) {
      return res.status(401).json({ error: "Usuario no encontrado" });
    }

    const usuario = usuarios[0];

    // Guardar datos del usuario en req.user
    req.user = {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol_id: usuario.rol_id,
      rol: usuario.rol,
    };

    next();
  } catch (error) {
    console.error("Error de autenticación:", error.message);
    return res.status(401).json({ error: "Token inválido" });
  }
};

// Middleware para verificar si el usuario tiene uno de los roles permitidos
const hasRole = (rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.user || !rolesPermitidos.includes(req.user.rol)) {
      return res.status(403).json({ error: "Acceso prohibido" });
    }
    next();
  };
};

module.exports = {
  isAuthenticated,
  hasRole,
};
