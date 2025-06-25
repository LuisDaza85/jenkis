// Rutas de la API para NaturaPiscis (PostgreSQL)

const express = require("express");
const router = express.Router();
const db = require("./db-connection");
const { isAuthenticated, hasRole } = require("./auth-middleware"); // ✅ Solo importamos, NO redefinimos

// Middleware para manejar errores
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// ===== RUTAS PÚBLICAS =====

// Obtener categorías
router.get("/categorias", asyncHandler(async (req, res) => {
  const categorias = await db.query("SELECT * FROM categorias");
  res.json(categorias);
}));
// Crear un nuevo producto
// Obtener productos del productor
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
    const { nombre, descripcion, precio, stock, categoria_id, imagen } = req.body;
    const { id: productor_id } = req.user;

    if (!nombre || !precio || !stock || !categoria_id) {
      return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    const nuevoProducto = await db.query(
      `
      INSERT INTO productos (productor_id, categoria_id, nombre, descripcion, precio, stock, imagen, unidad, disponible, destacado)
      VALUES ($1, $2, $3, $4, $5, $6, $7, 'kg', TRUE, FALSE)
      RETURNING *
      `,
      [productor_id, categoria_id, nombre, descripcion, precio, stock, imagen]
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
    const { id: productoId } = req.params;
    const { nombre, descripcion, precio, stock, categoria_id, imagen } = req.body;
    const { id: productor_id } = req.user;

    // Verificar que el producto pertenece al productor
    const existente = await db.query(
      "SELECT id FROM productos WHERE id = $1 AND productor_id = $2",
      [productoId, productor_id]
    );

    if (!existente.length) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    await db.query(
      `
      UPDATE productos
      SET nombre = $1, descripcion = $2, precio = $3, stock = $4, categoria_id = $5, imagen = $6
      WHERE id = $7 AND productor_id = $8
      `,
      [nombre, descripcion, precio, stock, categoria_id, imagen, productoId, productor_id]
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
    const { id: productoId } = req.params;
    const { id: productor_id } = req.user;

    const existente = await db.query(
      "SELECT id FROM productos WHERE id = $1 AND productor_id = $2",
      [productoId, productor_id]
    );

    if (!existente.length) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    await db.query(
      "DELETE FROM productos WHERE id = $1 AND productor_id = $2",
      [productoId, productor_id]
    );

    res.json({ message: "Producto eliminado exitosamente" });
  })
);


// Obtener productos destacados
router.get("/productos/destacados", asyncHandler(async (req, res) => {
  const productos = await db.query(`
    SELECT p.*, c.nombre as categoria, u.nombre as productor, u.nombre_empresa
    FROM productos p
    JOIN categorias c ON p.categoria_id = c.id
    JOIN usuarios u ON p.productor_id = u.id
    WHERE p.destacado = TRUE AND p.disponible = TRUE
    LIMIT 6
  `);

  for (const producto of productos) {
    const caracteristicas = await db.query(
      "SELECT caracteristica FROM caracteristicas_producto WHERE producto_id = $1",
      [producto.id]
    );
    producto.caracteristicas = caracteristicas.map((c) => c.caracteristica);
  }

  res.json(productos);
}));

// Buscar productos
router.get("/productos/buscar", asyncHandler(async (req, res) => {
  const { q, categoria, ordenar } = req.query;

  let sql = `
    SELECT p.*, c.nombre as categoria, u.nombre as productor, u.nombre_empresa
    FROM productos p
    JOIN categorias c ON p.categoria_id = c.id
    JOIN usuarios u ON p.productor_id = u.id
    WHERE p.disponible = TRUE
  `;
  const params = [];
  let paramIndex = 1;

  if (q) {
    sql += ` AND p.nombre ILIKE $${paramIndex}`;
    params.push(`%${q}%`);
    paramIndex++;
  }

  if (categoria && categoria !== "Todos") {
    sql += ` AND c.nombre = $${paramIndex}`;
    params.push(categoria);
    paramIndex++;
  }

  if (ordenar === "precio_asc") {
    sql += " ORDER BY p.precio ASC";
  } else if (ordenar === "precio_desc") {
    sql += " ORDER BY p.precio DESC";
  } else {
    sql += " ORDER BY p.destacado DESC, p.fecha_creacion DESC";
  }

  const productos = await db.query(sql, params);

  for (const producto of productos) {
    const caracteristicas = await db.query(
      "SELECT caracteristica FROM caracteristicas_producto WHERE producto_id = $1",
      [producto.id]
    );
    producto.caracteristicas = caracteristicas.map((c) => c.caracteristica);
  }

  res.json(productos);
}));

// Obtener detalle de un producto
router.get("/productos/:id", asyncHandler(async (req, res) => {
  const { id } = req.params;

  const productos = await db.query(`
    SELECT p.*, c.nombre as categoria, u.nombre as productor, u.nombre_empresa, u.foto_perfil as productor_imagen
    FROM productos p
    JOIN categorias c ON p.categoria_id = c.id
    JOIN usuarios u ON p.productor_id = u.id
    WHERE p.id = $1
  `, [id]);

  if (!productos.length) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  const producto = productos[0];

  const caracteristicas = await db.query(
    "SELECT caracteristica FROM caracteristicas_producto WHERE producto_id = $1",
    [id]
  );
  producto.caracteristicas = caracteristicas.map((c) => c.caracteristica);

  const opiniones = await db.query(`
    SELECT o.*, u.nombre as usuario
    FROM opiniones o
    JOIN usuarios u ON o.usuario_id = u.id
    WHERE o.producto_id = $1
    ORDER BY o.fecha DESC
  `, [id]);
  producto.opiniones = opiniones;

  res.json(producto);
}));

// ===== RUTAS PROTEGIDAS (Usuario logueado) =====

// Tu código para rutas protegidas como /perfil, /favoritos, /carrito, /pedidos, /notificaciones...

// Ejemplo de una:
router.get("/perfil", isAuthenticated, asyncHandler(async (req, res) => {
  const { id } = req.user;
  const usuarios = await db.query(`
    SELECT id, rol_id, nombre, email, telefono, direccion, fecha_registro, foto_perfil
    FROM usuarios
    WHERE id = $1
  `, [id]);

  if (!usuarios.length) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }

  res.json(usuarios[0]);
}));

// TODO: Aquí puedes pegar igual todo lo que ya tienes de /favoritos, /carrito, /pedidos, etc.
// (Todo eso estaba muy bien escrito, solo recuerda que las rutas protegidas deben llevar isAuthenticated)

// ===== RUTAS DEL PRODUCTOR (ROLE: "productor") =====

// Obtener productos del productor
router.get("/mis-productos", isAuthenticated, hasRole(["productor"]), asyncHandler(async (req, res) => {
  const { id } = req.user;

  const productos = await db.query(`
    SELECT p.*, c.nombre as categoria
    FROM productos p
    JOIN categorias c ON p.categoria_id = c.id
    WHERE p.productor_id = $1
    ORDER BY p.fecha_creacion DESC
  `, [id]);

  res.json(productos);
}));


// =========================================
// GESTIÓN DEL CARRITO DE COMPRAS
// =========================================

// Obtener todos los pedidos recibidos por el productor
// En api-routes.js o donde esté tu ruta:


router.get("/pedidos-recibidos", isAuthenticated, hasRole(["productor"]), async (req, res) => {
  try {
    const productorId = req.user.id;

    const result = await db.query(
      `SELECT DISTINCT p.id, p.fecha_pedido, p.fecha_entrega, p.estado, p.total, 
              u.nombre AS consumidor, p.metodo_envio
       FROM pedidos p
       JOIN detalles_pedido dp ON dp.pedido_id = p.id
       JOIN productos pr ON pr.id = dp.producto_id
       JOIN usuarios u ON p.consumidor_id = u.id
       WHERE pr.productor_id = $1
       ORDER BY p.fecha_pedido DESC`,
      [productorId]
    );

    console.log("Resultado completo del query:", result);

    // Enviar todo el resultado completo al cliente para inspección
    res.json(result);

  } catch (error) {
    console.error("Error al obtener pedidos recibidos:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// Agregar producto al carrito
router.post(
  "/carrito/agregar",
  isAuthenticated,
  asyncHandler(async (req, res) => {
    const { producto_id, cantidad } = req.body;
    const usuario_id = req.user.id;

    if (!producto_id || cantidad <= 0) {
      return res.status(400).json({ error: "Datos inválidos para agregar al carrito" });
    }

    const existente = await db.query(
      "SELECT id, cantidad FROM carrito_items WHERE usuario_id = $1 AND producto_id = $2",
      [usuario_id, producto_id]
    );

    if (existente.length > 0) {
      await db.query(
        "UPDATE carrito_items SET cantidad = cantidad + $1 WHERE id = $2",
        [cantidad, existente[0].id]
      );
    } else {
      await db.query(
        "INSERT INTO carrito_items (usuario_id, producto_id, cantidad) VALUES ($1, $2, $3)",
        [usuario_id, producto_id, cantidad]
      );
    }

    res.json({ message: "Producto añadido al carrito exitosamente" });
  })
);

// Obtener carrito actual del usuario
router.get(
  "/carrito",
  isAuthenticated,
  asyncHandler(async (req, res) => {
    const usuario_id = req.user.id;

    const carrito = await db.query(`
      SELECT ci.id, ci.cantidad, 
             p.id as producto_id, p.nombre, p.precio, p.imagen
      FROM carrito_items ci
      JOIN productos p ON ci.producto_id = p.id
      WHERE ci.usuario_id = $1
    `, [usuario_id]);

    res.json({ items: carrito });
  })
);

// Actualizar cantidad de un producto en el carrito
router.put(
  "/carrito/:id",
  isAuthenticated,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { cantidad } = req.body;
    const usuario_id = req.user.id;

    if (!cantidad || cantidad < 1) {
      return res.status(400).json({ error: "Cantidad inválida" });
    }

    const existente = await db.query(
      "SELECT id FROM carrito_items WHERE id = $1 AND usuario_id = $2",
      [id, usuario_id]
    );

    if (!existente.length) {
      return res.status(404).json({ error: "Producto no encontrado en tu carrito" });
    }

    await db.query(
      "UPDATE carrito_items SET cantidad = $1 WHERE id = $2",
      [cantidad, id]
    );

    res.json({ message: "Cantidad actualizada correctamente" });
  })
);

// Eliminar un producto del carrito
router.delete(
  "/carrito/:id",
  isAuthenticated,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const usuario_id = req.user.id;

    const existente = await db.query(
      "SELECT id FROM carrito_items WHERE id = $1 AND usuario_id = $2",
      [id, usuario_id]
    );

    if (!existente.length) {
      return res.status(404).json({ error: "Producto no encontrado en tu carrito" });
    }

    await db.query("DELETE FROM carrito_items WHERE id = $1", [id]);

    res.json({ message: "Producto eliminado del carrito" });
  })
);

// =========================================
// FIN DEL BLOQUE DE CARRITO
// =========================================

router.get("/estadisticas-productor", isAuthenticated, asyncHandler(async (req, res) => {
  const productorId = req.user.id; // Suponiendo que el productor ya está autenticado

  // Total de ventas
  const ventasTotales = await db.query(`
    SELECT COALESCE(SUM(dp.subtotal), 0) AS total_ventas
    FROM detalles_pedido dp
    JOIN productos p ON dp.producto_id = p.id
    WHERE p.productor_id = $1
  `, [productorId]);

  // Producción total (stock actual)
  const produccionTotal = await db.query(`
    SELECT COALESCE(SUM(stock), 0) AS produccion
    FROM productos
    WHERE productor_id = $1
  `, [productorId]);

  // Clientes activos (consumidores únicos)
  const clientesActivos = await db.query(`
    SELECT COUNT(DISTINCT p.consumidor_id) AS clientes
    FROM pedidos p
    JOIN detalles_pedido dp ON p.id = dp.pedido_id
    JOIN productos pr ON dp.producto_id = pr.id
    WHERE pr.productor_id = $1
  `, [productorId]);

  // Ventas mensuales
  const ventasMensuales = await db.query(`
    SELECT EXTRACT(MONTH FROM fecha_pedido) AS mes, SUM(dp.subtotal) AS total
    FROM pedidos p
    JOIN detalles_pedido dp ON p.id = dp.pedido_id
    JOIN productos pr ON dp.producto_id = pr.id
    WHERE pr.productor_id = $1
    GROUP BY mes
    ORDER BY mes
  `, [productorId]);

  // Distribución de productos
  const distribucionProductos = await db.query(`
    SELECT pr.nombre, COUNT(*) AS cantidad
    FROM detalles_pedido dp
    JOIN productos pr ON dp.producto_id = pr.id
    WHERE pr.productor_id = $1
    GROUP BY pr.nombre
    ORDER BY cantidad DESC
  `, [productorId]);

  // Armar respuesta
  res.json({
    total_ventas: ventasTotales[0].total_ventas,
    produccion: produccionTotal[0].produccion,
    clientes: clientesActivos[0].clientes,
    ventas_mensuales: ventasMensuales.map(v => ({
      mes: ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"][v.mes-1],
      valor: Number(v.total)
    })),
    distribucion_productos: distribucionProductos.map(p => ({
      producto: p.nombre,
      porcentaje: parseFloat((p.cantidad * 100) / distribucionProductos.reduce((sum, p) => sum + Number(p.cantidad), 0)).toFixed(2)
    }))
  });
}));

// Obtener datos de sensores por estanque
router.get("/sensores/:estanqueId", isAuthenticated, hasRole(["productor"]), asyncHandler(async (req, res) => {
  const { estanqueId } = req.params;
  const productorId = req.user.id;

  const datos = await db.query(`
    SELECT tipo_sensor, valor, unidad, fecha_registro
    FROM datos_sensores ds
    JOIN estanques e ON ds.estanque_id = e.id
    WHERE e.id = $1 AND e.productor_id = $2
    ORDER BY fecha_registro DESC
    LIMIT 100
  `, [estanqueId, productorId]);

  res.json(datos);
}));



// DESTACDOS 


// Obtener pedidos recientes del consumidor
router.get("/pedidos/recientes", isAuthenticated, hasRole(["consumidor"]), asyncHandler(async (req, res) => {
  const usuario_id = req.user.id;

  const pedidos = await db.query(`
    SELECT p.id, p.fecha_pedido AS date, p.estado AS status, SUM(dp.cantidad) AS items, SUM(dp.subtotal) AS total
    FROM pedidos p
    JOIN detalles_pedido dp ON p.id = dp.pedido_id
    WHERE p.consumidor_id = $1
    GROUP BY p.id
    ORDER BY p.fecha_pedido DESC
    LIMIT 5
  `, [usuario_id]);

  res.json(pedidos);
}));

// Registrar un nuevo pedido
router.post("/pedidos/crear", isAuthenticated, hasRole(["consumidor"]), asyncHandler(async (req, res) => {
  const {
    direccion_id,
    metodo_pago_id,
    metodo_envio,
    items,
    subtotal,
    costo_envio,
    total,
    notas
  } = req.body;
  const consumidor_id = req.user.id;

  const result = await db.query(`
    INSERT INTO pedidos (consumidor_id, direccion_id, metodo_pago_id, metodo_envio, subtotal, costo_envio, total, estado, notas)
    VALUES ($1, $2, $3, $4, $5, $6, $7, 'pendiente', $8)
    RETURNING id
  `, [consumidor_id, direccion_id, metodo_pago_id, metodo_envio, subtotal, costo_envio, total, notas]);

  const pedidoId = result[0].id;

  for (const item of items) {
    await db.query(`
      INSERT INTO detalles_pedido (pedido_id, producto_id, cantidad, precio_unitario, subtotal)
      VALUES ($1, $2, $3, $4, $5)
    `, [pedidoId, item.id, item.cantidad, item.precio, item.precio * item.cantidad]);
  }

  // Limpia el carrito si lo estás usando
  await db.query("DELETE FROM carrito_items WHERE usuario_id = $1", [consumidor_id]);

  res.status(201).json({ success: true, pedidoId });
}));

router.get("/productores", async (req, res) => {
  try {
    const { busqueda, pagina = 1, limite = 10 } = req.query;
    const offset = (pagina - 1) * limite;

    let query = `
      SELECT u.id, u.nombre, u.email, u.foto_perfil, u.descripcion_chaco, u.ubicacion, u.vende_cocinado
      FROM usuarios u
      WHERE u.rol_id = 2
    `;

    const params = [];
    let paramIndex = 1;

    if (busqueda) {
      query += ` AND (u.nombre ILIKE $${paramIndex} OR u.descripcion_chaco ILIKE $${paramIndex} OR u.ubicacion ILIKE $${paramIndex})`;
      params.push(`%${busqueda}%`);
      paramIndex++;
    }

    query += ` ORDER BY u.nombre ASC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(Number.parseInt(limite), Number.parseInt(offset));

    const result = await db.query(query, params);
    res.json(result);
  } catch (error) {
    console.error("Error al obtener productores:", error);
    res.status(500).json({ error: "Error al obtener productores" });
  }
});

// Ruta para obtener un productor por ID
router.get("/productores/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(`
      SELECT u.id, u.nombre, u.descripcion_chaco, u.ubicacion, u.vende_cocinado
      FROM usuarios u
      WHERE u.id = $1 AND u.rol_id = 2
    `, [id]);

    if (!result.length) {
      return res.status(404).json({ error: "Productor no encontrado" });
    }

    res.json(result[0]);
  } catch (error) {
    console.error("Error al obtener productor:", error);
    res.status(500).json({ error: "Error al obtener productor" });
  }
});

// Ruta para crear una reserva
router.post("/reservas", isAuthenticated, async (req, res) => {
  try {
    const { productor_id, producto_id, cantidad, fecha_reserva, hora_reserva, es_cocinado, notas } = req.body;

    if (req.user.rol_id !== 1) {
      return res.status(403).json({ error: "Solo consumidores pueden hacer reservas" });
    }

    const query = `
      INSERT INTO reservas (consumidor_id, productor_id, producto_id, cantidad, fecha_reserva, hora_reserva, es_cocinado, notas)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING id
    `;

    const result = await db.query(query, [
      req.user.id,
      productor_id,
      producto_id,
      cantidad,
      fecha_reserva,
      hora_reserva,
      es_cocinado,
      notas
    ]);

    res.status(201).json({ id: result[0].id, mensaje: "Reserva creada exitosamente" });
  } catch (error) {
    console.error("Error al crear reserva:", error);
    res.status(500).json({ error: "Error al crear reserva" });
  }
});

router.get("/productores/:id/productos", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(`
      SELECT p.*, c.nombre as categoria
      FROM productos p
      JOIN categorias c ON p.categoria_id = c.id
      WHERE p.productor_id = $1 AND p.disponible = TRUE
      ORDER BY p.fecha_creacion DESC
    `, [id]);

    res.json(result);
  } catch (error) {
    console.error("Error al obtener productos del productor:", error);
    res.status(500).json({ error: "Error al obtener productos del productor" });
  }
});
// Actualizar el estado de un pedido (por el productor)
router.put("/pedidos/:id/estado", isAuthenticated, hasRole(["productor"]), async (req, res) => {
  const { id } = req.params;
  const { nuevoEstado } = req.body;

  const estadosPermitidos = ["pendiente", "confirmado", "en preparación", "en camino", "entregado", "cancelado"];
  if (!estadosPermitidos.includes(nuevoEstado)) {
    return res.status(400).json({ error: "Estado no válido" });
  }

  try {
    await db.query(
      `UPDATE pedidos
       SET estado = $1
       WHERE id = $2`,
      [nuevoEstado, id]
    );

    res.json({ message: "Estado del pedido actualizado correctamente" });
  } catch (error) {
    console.error("Error al actualizar estado del pedido:", error);
    res.status(500).json({ error: "Error interno al actualizar estado" });
  }
});

module.exports = router;


// TODO: Y aquí igual continuar tus otras rutas para el productor: /mis-estanques, /pedidos-recibidos, etc.

// ===== Exportar el router =====

