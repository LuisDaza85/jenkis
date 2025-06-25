// Script para configurar la base de datos PostgreSQL para NaturaPiscis
const { Client, Pool } = require("pg")
const fs = require("fs")
const path = require("path")

// Configuración de la conexión a PostgreSQL
const config = {
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
}

// Nombre de la base de datos
const dbName = process.env.DB_NAME || "naturapiscis"

async function setupDatabase() {
  // Primero nos conectamos al servidor PostgreSQL para crear la base de datos si no existe
  const client = new Client({
    ...config,
    database: "postgres", // Nos conectamos a la base de datos por defecto
  })

  try {
    await client.connect()
    console.log("Conectado a PostgreSQL")

    // Verificar si la base de datos existe
    const checkDbResult = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [dbName])

    // Si la base de datos no existe, la creamos
    if (checkDbResult.rows.length === 0) {
      console.log(`Creando base de datos ${dbName}...`)
      await client.query(`CREATE DATABASE ${dbName}`)
      console.log(`Base de datos ${dbName} creada`)
    } else {
      console.log(`La base de datos ${dbName} ya existe`)
    }

    // Cerramos la conexión al servidor
    await client.end()

    // Ahora nos conectamos a la base de datos que acabamos de crear/verificar
    const pool = new Pool({
      ...config,
      database: dbName,
    })

    // Leer y ejecutar el archivo schema.sql
    console.log("Configurando esquema de la base de datos...")
    const schemaPath = path.join(__dirname, "schema.sql")
    const schemaSql = fs.readFileSync(schemaPath, "utf8")

    // Dividir el archivo SQL en instrucciones individuales
    // (esto es una simplificación, un parser SQL real sería más robusto)
    const statements = schemaSql
      .split(";")
      .map((statement) => statement.trim())
      .filter((statement) => statement.length > 0)

    // Ejecutar cada instrucción por separado
    for (const statement of statements) {
      try {
        await pool.query(statement)
      } catch (error) {
        console.error(`Error ejecutando instrucción SQL: ${statement}`)
        console.error(error)
        throw error
      }
    }

    // Insertar datos de muestra si existe el archivo sample_data.sql
    const sampleDataPath = path.join(__dirname, "sample_data.sql")
    if (fs.existsSync(sampleDataPath)) {
      console.log("Insertando datos de muestra...")
      const sampleDataSql = fs.readFileSync(sampleDataPath, "utf8")

      const sampleStatements = sampleDataSql
        .split(";")
        .map((statement) => statement.trim())
        .filter((statement) => statement.length > 0)

      for (const statement of sampleStatements) {
        try {
          await pool.query(statement)
        } catch (error) {
          console.error(`Error insertando datos de muestra: ${statement}`)
          console.error(error)
          // Continuamos con las siguientes instrucciones aunque haya un error
        }
      }
    }

    console.log("Configuración de la base de datos completada")
    await pool.end()
  } catch (error) {
    console.error("Error configurando la base de datos:", error)
    process.exit(1)
  }
}

// Ejecutar la configuración
setupDatabase()
