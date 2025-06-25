// db-connection.js

const { Pool } = require("pg");
require("dotenv").config();

// Configuración de la conexión a PostgreSQL
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "naturapiscis",
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Evento para cuando se crea una conexión
pool.on("connect", () => {
  console.log("Conexión a PostgreSQL establecida");
});

// Evento para errores en el pool
pool.on("error", (err) => {
  console.error("Error inesperado en el pool de PostgreSQL", err);
  process.exit(-1);
});

// Función para probar la conexión
const testConnection = async () => {
  try {
    await pool.query("SELECT 1"); // Consulta simple
    console.log("✅ Conexión a la base de datos PostgreSQL verificada correctamente.");
    return true;
  } catch (error) {
    console.error("❌ Error al verificar conexión a la base de datos:", error.message);
    return false;
  }
};

// Función para ejecutar consultas
const query = async (text, params = []) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log("Consulta ejecutada", { text, params, duration, rows: res.rowCount });
    return res.rows;
  } catch (error) {
    console.error("Error ejecutando consulta", { text, params, error: error.message });
    throw error;
  }
};

// Función para ejecutar transacciones
const transaction = async (callback) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const tx = {
      query: (text, params) => client.query(text, params).then((res) => res.rows),
    };
    const result = await callback(tx);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Error en transacción", { error: error.message });
    throw error;
  } finally {
    client.release();
  }
};

// Función para cerrar el pool
const end = async () => {
  try {
    await pool.end();
    console.log("Pool de conexiones cerrado");
  } catch (error) {
    console.error("Error al cerrar el pool de conexiones", error);
    throw error;
  }
};

// Exportar todas las funciones
module.exports = {
  query,
  transaction,
  end,
  pool,
  testConnection,  // <<< AÑADIDO
};
