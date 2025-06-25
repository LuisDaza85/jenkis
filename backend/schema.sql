-- Esquema de base de datos para NaturaPiscis (PostgreSQL)

-- Tabla de roles
CREATE TABLE IF NOT EXISTS roles (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    descripcion TEXT
);

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    rol_id INTEGER NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    telefono VARCHAR(20),
    direccion TEXT,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ultimo_acceso TIMESTAMP,
    foto_perfil VARCHAR(255),
    activo BOOLEAN DEFAULT TRUE,
    verificado BOOLEAN DEFAULT FALSE,
    nombre_empresa VARCHAR(100),
    rfc VARCHAR(20),
    tipo_empresa VARCHAR(50),
    num_empleados VARCHAR(20),
    sitio_web VARCHAR(100),
    descripcion TEXT,
    facebook VARCHAR(100),
    instagram VARCHAR(100),
    twitter VARCHAR(100),
    FOREIGN KEY (rol_id) REFERENCES roles(id)
);

-- Tabla de categorías de productos
CREATE TABLE IF NOT EXISTS categorias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    descripcion TEXT,
    icono VARCHAR(50)
);

-- Tabla de productos
CREATE TABLE IF NOT EXISTS productos (
    id SERIAL PRIMARY KEY,
    productor_id INTEGER NOT NULL,
    categoria_id INTEGER NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    unidad VARCHAR(20) DEFAULT 'kg',
    imagen VARCHAR(255),
    disponible BOOLEAN DEFAULT TRUE,
    destacado BOOLEAN DEFAULT FALSE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (productor_id) REFERENCES usuarios(id),
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

-- Tabla de características de productos
CREATE TABLE IF NOT EXISTS caracteristicas_producto (
    id SERIAL PRIMARY KEY,
    producto_id INTEGER NOT NULL,
    caracteristica VARCHAR(100) NOT NULL,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE
);

-- Tabla de estanques
CREATE TABLE IF NOT EXISTS estanques (
    id SERIAL PRIMARY KEY,
    productor_id INTEGER NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    tipo VARCHAR(50),
    capacidad DECIMAL(10, 2),
    unidad_capacidad VARCHAR(20) DEFAULT 'litros',
    especie VARCHAR(100),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (productor_id) REFERENCES usuarios(id)
);

-- Tabla de datos de sensores
CREATE TABLE IF NOT EXISTS datos_sensores (
    id SERIAL PRIMARY KEY,
    estanque_id INTEGER NOT NULL,
    tipo_sensor VARCHAR(50) NOT NULL,
    valor DECIMAL(10, 2) NOT NULL,
    unidad VARCHAR(20),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (estanque_id) REFERENCES estanques(id)
);

-- Tabla de direcciones
CREATE TABLE IF NOT EXISTS direcciones (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    nombre VARCHAR(50) NOT NULL,
    direccion TEXT NOT NULL,
    ciudad VARCHAR(100) NOT NULL,
    codigo_postal VARCHAR(10) NOT NULL,
    telefono VARCHAR(20),
    predeterminada BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Tabla de métodos de pago
CREATE TABLE IF NOT EXISTS metodos_pago (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    titular VARCHAR(100),
    numero VARCHAR(50),
    expiracion VARCHAR(10),
    email VARCHAR(100),
    predeterminado BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Tabla de pedidos
CREATE TABLE IF NOT EXISTS pedidos (
    id SERIAL PRIMARY KEY,
    consumidor_id INTEGER NOT NULL,
    direccion_id INTEGER NOT NULL,
    metodo_pago_id INTEGER NOT NULL,
    estado VARCHAR(50) NOT NULL DEFAULT 'pendiente',
    subtotal DECIMAL(10, 2) NOT NULL,
    costo_envio DECIMAL(10, 2) NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    metodo_envio VARCHAR(50) NOT NULL,
    fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_entrega TIMESTAMP,
    notas TEXT,
    FOREIGN KEY (consumidor_id) REFERENCES usuarios(id),
    FOREIGN KEY (direccion_id) REFERENCES direcciones(id),
    FOREIGN KEY (metodo_pago_id) REFERENCES metodos_pago(id)
);

-- Tabla de detalles de pedido
CREATE TABLE IF NOT EXISTS detalles_pedido (
    id SERIAL PRIMARY KEY,
    pedido_id INTEGER NOT NULL,
    producto_id INTEGER NOT NULL,
    cantidad INTEGER NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
    FOREIGN KEY (producto_id) REFERENCES productos(id)
);

-- Tabla de favoritos
CREATE TABLE IF NOT EXISTS favoritos (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    producto_id INTEGER NOT NULL,
    fecha_agregado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
    UNIQUE (usuario_id, producto_id)
);

-- Tabla de opiniones/reseñas
CREATE TABLE IF NOT EXISTS opiniones (
    id SERIAL PRIMARY KEY,
    producto_id INTEGER NOT NULL,
    usuario_id INTEGER NOT NULL,
    calificacion INTEGER NOT NULL CHECK (calificacion BETWEEN 1 AND 5),
    comentario TEXT,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Tabla de notificaciones
CREATE TABLE IF NOT EXISTS notificaciones (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    titulo VARCHAR(100) NOT NULL,
    mensaje TEXT NOT NULL,
    leida BOOLEAN DEFAULT FALSE,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    enlace VARCHAR(255),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Tabla de mensajes
CREATE TABLE IF NOT EXISTS mensajes (
    id SERIAL PRIMARY KEY,
    emisor_id INTEGER NOT NULL,
    receptor_id INTEGER NOT NULL,
    asunto VARCHAR(100),
    contenido TEXT NOT NULL,
    leido BOOLEAN DEFAULT FALSE,
    fecha_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (emisor_id) REFERENCES usuarios(id),
    FOREIGN KEY (receptor_id) REFERENCES usuarios(id)
);

-- Tabla de certificaciones
CREATE TABLE IF NOT EXISTS certificaciones (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    icono VARCHAR(50)
);

-- Tabla de certificaciones de productor
CREATE TABLE IF NOT EXISTS certificaciones_productor (
    id SERIAL PRIMARY KEY,
    productor_id INTEGER NOT NULL,
    certificacion_id INTEGER NOT NULL,
    fecha_obtencion DATE NOT NULL,
    fecha_vencimiento DATE,
    estado VARCHAR(50) DEFAULT 'Vigente',
    FOREIGN KEY (productor_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (certificacion_id) REFERENCES certificaciones(id)
);

-- Tabla de métodos de envío
CREATE TABLE IF NOT EXISTS metodos_envio (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT
);

-- Tabla de métodos de envío por productor
CREATE TABLE IF NOT EXISTS metodos_envio_productor (
    id SERIAL PRIMARY KEY,
    productor_id INTEGER NOT NULL,
    metodo_envio_id INTEGER NOT NULL,
    disponible BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (productor_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (metodo_envio_id) REFERENCES metodos_envio(id)
);

-- Tabla de preferencias de usuario
CREATE TABLE IF NOT EXISTS preferencias_usuario (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    notificaciones_email BOOLEAN DEFAULT TRUE,
    notificaciones_push BOOLEAN DEFAULT TRUE,
    notificaciones_sms BOOLEAN DEFAULT FALSE,
    boletin_noticias BOOLEAN DEFAULT TRUE,
    ofertas BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Tabla de dispositivos conectados
CREATE TABLE IF NOT EXISTS dispositivos_conectados (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    ubicacion VARCHAR(100),
    ultimo_acceso TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    token VARCHAR(255),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Crear trigger para actualizar fecha_actualizacion en productos
CREATE OR REPLACE FUNCTION update_fecha_actualizacion_productos()
RETURNS TRIGGER AS $$
BEGIN
    NEW.fecha_actualizacion = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_fecha_actualizacion_productos
BEFORE UPDATE ON productos
FOR EACH ROW
EXECUTE FUNCTION update_fecha_actualizacion_productos();
