// Rutas de autenticación para NaturaPiscis (PostgreSQL)

const express = require("express")
const router = express.Router()
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const db = require("./db-connection")
const { isAuthenticated, hasRole } = require("./auth-middleware");

// Middleware para manejar errores
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next)
}

// Ruta para registro de usuarios
router.post(
  "/registro",
  asyncHandler(async (req, res) => {
    const { nombre, email, password, telefono, rol_id = 3 } = req.body // rol_id 3 = consumidor por defecto

    // Validar datos
    if (!nombre || !email || !password) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" })
    }

    try {
      // Verificar si el email ya existe
      const existente = await db.query("SELECT id FROM usuarios WHERE email = $1", [email])

      if (existente && existente.length > 0) {
        return res.status(400).json({ error: "El email ya está registrado" })
      }

      // Encriptar contraseña
      const salt = await bcrypt.genSalt(10)
      const hashedPassword = await bcrypt.hash(password, salt)

      // Crear usuario
      const result = await db.query(
        `INSERT INTO usuarios 
         (nombre, email, password, telefono, rol_id) 
         VALUES ($1, $2, $3, $4, $5) RETURNING id`,
        [nombre, email, hashedPassword, telefono, rol_id],
      )

      const userId = result[0].id

      // Crear preferencias por defecto
      await db.query(
        `INSERT INTO preferencias_usuario 
         (usuario_id, notificaciones_email, notificaciones_push, notificaciones_sms, boletin_noticias, ofertas) 
         VALUES ($1, TRUE, TRUE, FALSE, TRUE, TRUE)`,
        [userId],
      )

      // Generar token
      const token = jwt.sign(
        { id: userId, nombre, email, rol_id },
        process.env.JWT_SECRET || "naturapiscis_secret_key",
        { expiresIn: "7d" },
      )

      res.status(201).json({
        token,
        usuario: {
          id: userId,
          nombre,
          email,
          rol_id,
        },
        message: "Usuario registrado correctamente",
      })
    } catch (error) {
      console.error("Error en registro:", error)
      res.status(500).json({ error: "Error al registrar usuario" })
    }
  }),
)

// Ruta para login
router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body

    // Validar datos
    if (!email || !password) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" })
    }

    try {
      // Buscar usuario
      const usuarios = await db.query(
        `SELECT id, nombre, email, password, rol_id, foto_perfil 
         FROM usuarios 
         WHERE email = $1`,
        [email],
      )

      if (!usuarios || usuarios.length === 0) {
        return res.status(400).json({ error: "Credenciales inválidas" })
      }

      const usuario = usuarios[0]

      // Verificar contraseña
      const isMatch = await bcrypt.compare(password, usuario.password)
      if (!isMatch) {
        return res.status(400).json({ error: "Credenciales inválidas" })
      }

      // Generar token
      const token = jwt.sign(
        { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol_id: usuario.rol_id },
        process.env.JWT_SECRET || "naturapiscis_secret_key",
        { expiresIn: "7d" },
      )

      // Registrar dispositivo conectado
      const userAgent = req.headers["user-agent"] || "Navegador desconocido"
      await db.query(
        `INSERT INTO dispositivos_conectados 
         (usuario_id, nombre, ubicacion) 
         VALUES ($1, $2, $3)`,
        [usuario.id, userAgent, "Ubicación desconocida"],
      )

      res.json({
        token,
        usuario: {
          id: usuario.id,
          nombre: usuario.nombre,
          email: usuario.email,
          rol_id: usuario.rol_id,
          foto_perfil: usuario.foto_perfil,
        },
        message: "Inicio de sesión exitoso",
      })
    } catch (error) {
      console.error("Error en login:", error)
      res.status(500).json({ error: "Error al iniciar sesión" })
    }
  }),
)

// Ruta para verificar token
router.get(
  "/verificar",
  asyncHandler(async (req, res) => {
    const token = req.headers.authorization?.split(" ")[1]

    if (!token) {
      return res.status(401).json({ error: "No autorizado" })
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "naturapiscis_secret_key")

      // Verificar que el usuario siga existiendo
      const usuarios = await db.query(
        `SELECT id, nombre, email, rol_id, foto_perfil 
         FROM usuarios 
         WHERE id = $1`,
        [decoded.id],
      )

      if (!usuarios || usuarios.length === 0) {
        return res.status(401).json({ error: "Usuario no encontrado" })
      }

      const usuario = usuarios[0]

      res.json({
        usuario: {
          id: usuario.id,
          nombre: usuario.nombre,
          email: usuario.email,
          rol_id: usuario.rol_id,
          foto_perfil: usuario.foto_perfil,
        },
      })
    } catch (error) {
      return res.status(401).json({ error: "Token inválido" })
    }
  }),
)

// Ruta para cerrar sesión (solo para registro de actividad)
router.post(
  "/logout",
  asyncHandler(async (req, res) => {
    const token = req.headers.authorization?.split(" ")[1]

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "naturapiscis_secret_key")

        // Actualizar último acceso del dispositivo
        const userAgent = req.headers["user-agent"] || "Navegador desconocido"
        await db.query(
          `UPDATE dispositivos_conectados 
           SET ultimo_acceso = NOW() 
           WHERE usuario_id = $1 AND nombre = $2 
           ORDER BY ultimo_acceso DESC 
           LIMIT 1`,
          [decoded.id, userAgent],
        )
      } catch (error) {
        // Ignorar errores de token
      }
    }

    res.json({ message: "Sesión cerrada correctamente" })
  }),
)
// ===============================
// GESTIÓN DE PRODUCTOS DEL PRODUCTOR
// ===============================
router.get(
  "/mis-productos",
  isAuthenticated,
  hasRole(["productor"]),
  asyncHandler(async (req, res) => {
    const { id } = req.user;

    const productos = await db.query(
      `
      SELECT p.*, c.nombre as categoria
      FROM productos p
      JOIN categorias c ON p.categoria_id = c.id
      WHERE p.productor_id = $1
      ORDER BY p.fecha_creacion DESC
      `,
      [id]
    );

    res.json(productos);
  })
);

// Crear un nuevo producto
router.post(
  "/mis-productos",
  isAuthenticated,
  hasRole(["productor"]),
  asyncHandler(async (req, res) => {
    const { nombre, descripcion, precio, stock, categoria_id, imagen, unidad = 'kg', disponible = true, destacado = false } = req.body;
    const { id: productor_id } = req.user;

    if (!nombre || !precio || !stock || !categoria_id) {
      return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    const nuevoProducto = await db.query(
      `
      INSERT INTO productos (productor_id, categoria_id, nombre, descripcion, precio, stock, unidad, imagen, disponible, destacado)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *
      `,
      [productor_id, categoria_id, nombre, descripcion, precio, stock, unidad, imagen, disponible, destacado]
    );

    res.status(201).json({ message: "Producto creado exitosamente", producto: nuevoProducto[0] });
  })
);

// Editar un producto existente
router.put(
  "/mis-productos/:id",
  isAuthenticated,
  hasRole(["productor"]),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock, categoria_id, imagen, unidad = 'kg', disponible = true, destacado = false } = req.body;
    const { id: productor_id } = req.user;

    const productoExistente = await db.query(
      "SELECT * FROM productos WHERE id = $1 AND productor_id = $2",
      [id, productor_id]
    );

    if (productoExistente.length === 0) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    await db.query(
      `
      UPDATE productos 
      SET nombre = $1, descripcion = $2, precio = $3, stock = $4, categoria_id = $5, imagen = $6, unidad = $7, disponible = $8, destacado = $9
      WHERE id = $10 AND productor_id = $11
      `,
      [nombre, descripcion, precio, stock, categoria_id, imagen, unidad, disponible, destacado, id, productor_id]
    );

    res.json({ message: "Producto actualizado exitosamente" });
  })
);

// Eliminar un producto
router.delete(
  "/mis-productos/:id",
  isAuthenticated,
  hasRole(["productor"]),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { id: productor_id } = req.user;

    const productoExistente = await db.query(
      "SELECT * FROM productos WHERE id = $1 AND productor_id = $2",
      [id, productor_id]
    );

    if (productoExistente.length === 0) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    await db.query(
      "DELETE FROM productos WHERE id = $1 AND productor_id = $2",
      [id, productor_id]
    );

    res.json({ message: "Producto eliminado exitosamente" });
  })
);



module.exports = router
