import * as SQLite from 'expo-sqlite';

let dbPromise = null;

// Abre la base de datos y crea la tabla si no existe
export const inicializarBD = async () => {
  const db = await SQLite.openDatabaseAsync('usuarios.db');
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL
    );
  `);
  return db;
};

// Abre la BD una sola vez y la reutiliza en todo el proyecto
export const getDb = () => {
  if (!dbPromise) {
    dbPromise = inicializarBD().catch((error) => {
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
};
