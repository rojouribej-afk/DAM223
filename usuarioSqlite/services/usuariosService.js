import {
  insertarUsuario,
  obtenerTodos,
  actualizarPorId,
  eliminarPorId,
} from '../repositories/usuariosRepository';

export const validarUsuario = (nombre, edad) => {
  if (!nombre || nombre.trim() === '') {
    return { valido: false, error: 'El nombre es obligatorio.' };
  }
  if (nombre.trim().length < 2) {
    return { valido: false, error: 'El nombre debe tener al menos 2 caracteres.' };
  }
  if (!edad || String(edad).trim() === '') {
    return { valido: false, error: 'La edad es obligatoria.' };
  }
  const n = Number(edad);
  if (!Number.isInteger(n) || n < 1 || n > 120) {
    return { valido: false, error: 'La edad debe ser un número entero entre 1 y 120.' };
  }
  return { valido: true };
};

export const obtenerUsuarios = async () => {
  return await obtenerTodos();
};

export const agregarUsuario = async (nombre, edad) => {
  const v = validarUsuario(nombre, edad);
  if (!v.valido) return { ok: false, error: v.error };

  await insertarUsuario(nombre.trim(), Number(edad));
  return { ok: true };
};

export const actualizarUsuario = async (id, nombre, edad) => {
  const v = validarUsuario(nombre, edad);
  if (!v.valido) return { ok: false, error: v.error };

  await actualizarPorId(Number(id), nombre.trim(), Number(edad));
  return { ok: true };
};

export const eliminarUsuario = async (id) => {
  await eliminarPorId(Number(id));
  return { ok: true };
};
