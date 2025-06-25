-- Datos de muestra para NaturaPiscis (PostgreSQL)

-- Insertar roles
INSERT INTO roles (nombre, descripcion) VALUES
('admin', 'Administrador del sistema'),
('productor', 'Productor de pescado'),
('consumidor', 'Consumidor final');

-- Insertar usuarios (contraseña: password123)
INSERT INTO usuarios (rol_id, nombre, email, password, telefono, direccion, foto_perfil, verificado, nombre_empresa, tipo_empresa, descripcion) VALUES
(1, 'Admin Sistema', 'admin@naturapiscis.com', '$2a$10$XgNuWtngaYZNGkYCNqJ0WuPnJ3zBrbJ5vB4cJnD6rva.u.ZYJx5Hy', '5551234567', 'Oficina Central', 'admin.jpg', TRUE, 'NaturaPiscis', 'Empresa', 'Administración del sistema'),
(2, 'Juan Pérez', 'juan.perez@example.com', '$2a$10$XgNuWtngaYZNGkYCNqJ0WuPnJ3zBrbJ5vB4cJnD6rva.u.ZYJx5Hy', '5552345678', 'Granja Los Peces 123', 'juan.jpg', TRUE, 'Piscícola El Dorado', 'Pequeña', 'Producción de truchas y carpas de alta calidad'),
(2, 'María Rodríguez', 'maria.rodriguez@example.com', '$2a$10$XgNuWtngaYZNGkYCNqJ0WuPnJ3zBrbJ5vB4cJnD6rva.u.ZYJx5Hy', '5553456789', 'Estanques Azules 456', 'maria.jpg', TRUE, 'Acuicultura Sustentable', 'Mediana', 'Especialistas en tilapia y bagre'),
(3, 'Carlos López', 'carlos.lopez@example.com', '$2a$10$XgNuWtngaYZNGkYCNqJ0WuPnJ3zBrbJ5vB4cJnD6rva.u.ZYJx5Hy', '5554567890', 'Calle Principal 789', 'carlos.jpg', TRUE, NULL, NULL, NULL),
(3, 'Ana Martínez', 'ana.martinez@example.com', '$2a$10$XgNuWtngaYZNGkYCNqJ0WuPnJ3zBrbJ5vB4cJnD6rva.u.ZYJx5Hy', '5555678901', 'Avenida Central 012', 'ana.jpg', TRUE, NULL, NULL, NULL);

-- Insertar categorías
INSERT INTO categorias (nombre, descripcion, icono) VALUES
('Pescado Fresco', 'Pescado recién capturado o cosechado', 'fish'),
('Pescado Congelado', 'Pescado preservado mediante congelación', 'snowflake'),
('Mariscos', 'Diversos tipos de mariscos', 'anchor'),
('Filetes', 'Cortes de pescado sin espinas', 'knife'),
('Orgánico', 'Productos certificados orgánicos', 'leaf');

-- Insertar productos
INSERT INTO productos (productor_id, categoria_id, nombre, descripcion, precio, stock, unidad, imagen, disponible, destacado) VALUES
(2, 1, 'Trucha Arcoiris', 'Trucha fresca de agua dulce', 120.00, 50, 'kg', 'trucha.jpg', TRUE, TRUE),
(2, 1, 'Carpa Común', 'Carpa fresca de estanque', 80.00, 30, 'kg', 'carpa.jpg', TRUE, FALSE),
(2, 4, 'Filete de Trucha', 'Filete fresco sin espinas', 180.00, 25, 'kg', 'filete-trucha.jpg', TRUE, TRUE),
(3, 1, 'Tilapia Fresca', 'Tilapia cosechada el mismo día', 95.00, 40, 'kg', 'tilapia.jpg', TRUE, TRUE),
(3, 3, 'Camarón de Granja', 'Camarón cultivado en agua dulce', 220.00, 20, 'kg', 'camaron.jpg', TRUE, TRUE),
(3, 4, 'Filete de Tilapia', 'Filete limpio y sin espinas', 140.00, 35, 'kg', 'filete-tilapia.jpg', TRUE, FALSE),
(2, 5, 'Trucha Orgánica', 'Trucha cultivada con métodos orgánicos', 160.00, 15, 'kg', 'trucha-organica.jpg', TRUE, TRUE),
(3, 2, 'Bagre Congelado', 'Bagre congelado en el punto óptimo', 75.00, 60, 'kg', 'bagre.jpg', TRUE, FALSE);

-- Insertar características de productos
INSERT INTO caracteristicas_producto (producto_id, caracteristica) VALUES
(1, 'Fresco del día'),
(1, 'Alto en omega 3'),
(1, 'Cultivado en agua de manantial'),
(2, 'Bajo en grasa'),
(2, 'Ideal para caldos'),
(3, 'Sin espinas'),
(3, 'Listo para cocinar'),
(4, 'Alto contenido proteico'),
(4, 'Sabor suave'),
(5, 'Tamaño jumbo'),
(5, 'Cultivado sin antibióticos'),
(6, 'Perfecto para filetear'),
(6, 'Carne blanca y firme'),
(7, 'Certificación orgánica'),
(7, 'Alimentación 100% natural'),
(8, 'Congelado individualmente'),
(8, 'Conserva todos los nutrientes');

-- Insertar estanques
INSERT INTO estanques (productor_id, nombre, tipo, capacidad, unidad_capacidad, especie, activo) VALUES
(2, 'Estanque 1', 'Circular', 5000, 'litros', 'Trucha Arcoiris', TRUE),
(2, 'Estanque 2', 'Rectangular', 8000, 'litros', 'Carpa Común', TRUE),
(2, 'Estanque 3', 'Circular', 5000, 'litros', 'Trucha Arcoiris', TRUE),
(3, 'Laguna A', 'Natural', 15000, 'litros', 'Tilapia', TRUE),
(3, 'Tanque B', 'Rectangular', 6000, 'litros', 'Camarón', TRUE),
(3, 'Tanque C', 'Rectangular', 6000, 'litros', 'Bagre', TRUE);

-- Insertar datos de sensores
INSERT INTO datos_sensores (estanque_id, tipo_sensor, valor, unidad) VALUES
(1, 'temperatura', 18.5, '°C'),
(1, 'ph', 7.2, 'pH'),
(1, 'oxigeno', 8.5, 'mg/L'),
(1, 'turbidez', 5.2, 'NTU'),
(2, 'temperatura', 22.3, '°C'),
(2, 'ph', 7.0, 'pH'),
(2, 'oxigeno', 7.8, 'mg/L'),
(2, 'turbidez', 8.5, 'NTU'),
(3, 'temperatura', 19.1, '°C'),
(3, 'ph', 7.3, 'pH'),
(3, 'oxigeno', 8.2, 'mg/L'),
(3, 'turbidez', 4.8, 'NTU'),
(4, 'temperatura', 25.6, '°C'),
(4, 'ph', 6.8, 'pH'),
(4, 'oxigeno', 6.5, 'mg/L'),
(4, 'turbidez', 12.3, 'NTU'),
(5, 'temperatura', 26.2, '°C'),
(5, 'ph', 7.5, 'pH'),
(5, 'oxigeno', 7.2, 'mg/L'),
(5, 'turbidez', 7.8, 'NTU'),
(6, 'temperatura', 24.8, '°C'),
(6, 'ph', 6.9, 'pH'),
(6, 'oxigeno', 6.8, 'mg/L'),
(6, 'turbidez', 9.5, 'NTU');

-- Insertar direcciones
INSERT INTO direcciones (usuario_id, nombre, direccion, ciudad, codigo_postal, telefono, predeterminada) VALUES
(4, 'Casa', 'Calle Principal 789', 'Ciudad de México', '01000', '5554567890', TRUE),
(4, 'Oficina', 'Av. Reforma 123', 'Ciudad de México', '06500', '5554567890', FALSE),
(5, 'Domicilio', 'Avenida Central 012', 'Guadalajara', '44100', '5555678901', TRUE);

-- Insertar métodos de pago
INSERT INTO metodos_pago (usuario_id, tipo, titular, numero, expiracion, predeterminado) VALUES
(4, 'tarjeta', 'Carlos López', '4111XXXXXXXX1111', '12/25', TRUE),
(4, 'paypal', NULL, NULL, NULL, FALSE),
(5, 'tarjeta', 'Ana Martínez', '5555XXXXXXXX5555', '10/24', TRUE);

-- Insertar certificaciones
INSERT INTO certificaciones (nombre, descripcion, icono) VALUES
('Orgánico', 'Certificación de producción orgánica', 'leaf'),
('Sustentable', 'Prácticas de producción sustentable', 'recycle'),
('Bienestar Animal', 'Cumple estándares de bienestar animal', 'heart'),
('Calidad Premium', 'Producto de calidad superior', 'star');

-- Insertar certificaciones de productor
INSERT INTO certificaciones_productor (productor_id, certificacion_id, fecha_obtencion, fecha_vencimiento) VALUES
(2, 1, '2022-01-15', '2023-01-15'),
(2, 3, '2022-03-10', '2023-03-10'),
(3, 2, '2022-02-20', '2023-02-20'),
(3, 4, '2022-04-05', '2023-04-05');

-- Insertar métodos de envío
INSERT INTO metodos_envio (nombre, descripcion) VALUES
('Estándar', 'Entrega en 3-5 días hábiles'),
('Express', 'Entrega en 24-48 horas'),
('Recogida en tienda', 'El cliente recoge en el punto de venta');

-- Insertar métodos de envío por productor
INSERT INTO metodos_envio_productor (productor_id, metodo_envio_id, disponible) VALUES
(2, 1, TRUE),
(2, 2, TRUE),
(2, 3, TRUE),
(3, 1, TRUE),
(3, 2, TRUE),
(3, 3, FALSE);

-- Insertar preferencias de usuario
INSERT INTO preferencias_usuario (usuario_id, notificaciones_email, notificaciones_push, notificaciones_sms, boletin_noticias, ofertas) VALUES
(2, TRUE, TRUE, FALSE, TRUE, TRUE),
(3, TRUE, TRUE, FALSE, TRUE, TRUE),
(4, TRUE, TRUE, FALSE, TRUE, TRUE),
(5, TRUE, FALSE, FALSE, FALSE, TRUE);

-- Insertar dispositivos conectados
INSERT INTO dispositivos_conectados (usuario_id, nombre, ubicacion) VALUES
(2, 'Chrome en Windows', 'Ciudad de México'),
(3, 'Safari en iPhone', 'Guadalajara'),
(4, 'Firefox en MacBook', 'Ciudad de México'),
(5, 'Chrome en Android', 'Guadalajara');

-- Insertar pedidos de ejemplo
INSERT INTO pedidos (consumidor_id, direccion_id, metodo_pago_id, estado, subtotal, costo_envio, total, metodo_envio, fecha_pedido, notas) VALUES
(4, 1, 1, 'entregado', 320.00, 50.00, 370.00, 'Estándar', '2023-01-10 14:30:00', 'Dejar con el portero'),
(5, 3, 3, 'en_camino', 440.00, 80.00, 520.00, 'Express', '2023-01-15 10:15:00', NULL),
(4, 1, 1, 'pendiente', 180.00, 50.00, 230.00, 'Estándar', '2023-01-20 16:45:00', 'Llamar antes de entregar');

-- Insertar detalles de pedido
INSERT INTO detalles_pedido (pedido_id, producto_id, cantidad, precio_unitario, subtotal) VALUES
(1, 1, 2, 120.00, 240.00),
(1, 3, 0.5, 180.00, 90.00),
(2, 4, 2, 95.00, 190.00),
(2, 5, 1, 220.00, 220.00),
(3, 7, 1, 160.00, 160.00),
(3, 2, 0.25, 80.00, 20.00);

-- Insertar favoritos
INSERT INTO favoritos (usuario_id, producto_id) VALUES
(4, 1),
(4, 3),
(4, 5),
(5, 4),
(5, 7);

-- Insertar opiniones
INSERT INTO opiniones (producto_id, usuario_id, calificacion, comentario) VALUES
(1, 4, 5, 'Excelente calidad, muy fresco'),
(3, 4, 4, 'Muy buen producto, pero un poco caro'),
(4, 5, 5, 'La mejor tilapia que he probado'),
(5, 4, 3, 'Buen tamaño pero no tan fresco como esperaba'),
(7, 5, 5, 'Increíble sabor, vale cada centavo');

-- Insertar notificaciones
INSERT INTO notificaciones (usuario_id, tipo, titulo, mensaje, leida, enlace) VALUES
(2, 'pedido', 'Nuevo pedido recibido', 'Has recibido un nuevo pedido de Carlos López', TRUE, '/pedidos/1'),
(3, 'pedido', 'Nuevo pedido recibido', 'Has recibido un nuevo pedido de Ana Martínez', FALSE, '/pedidos/2'),
(4, 'pedido', 'Pedido entregado', 'Tu pedido #1 ha sido entregado', TRUE, '/mis-pedidos/1'),
(4, 'sistema', 'Oferta especial', 'Aprovecha 20% de descuento en truchas', FALSE, '/tienda'),
(5, 'pedido', 'Pedido en camino', 'Tu pedido #2 está en camino', FALSE, '/mis-pedidos/2');

-- Insertar mensajes
INSERT INTO mensajes (emisor_id, receptor_id, asunto, contenido, leido) VALUES
(4, 2, 'Consulta sobre producto', '¿La trucha es de agua dulce o salada?', TRUE),
(2, 4, 'Re: Consulta sobre producto', 'Todas nuestras truchas son de agua dulce, criadas en manantiales naturales.', TRUE),
(5, 3, 'Disponibilidad de camarón', '¿Tienen disponibilidad de camarón para la próxima semana?', FALSE),
(1, 2, 'Actualización del sistema', 'Hemos actualizado la plataforma con nuevas funcionalidades.', TRUE),
(1, 3, 'Actualización del sistema', 'Hemos actualizado la plataforma con nuevas funcionalidades.', FALSE);
