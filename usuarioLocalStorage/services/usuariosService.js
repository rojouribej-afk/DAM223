
import { guardarDato, recuperarDato } from '../storage/localStorage';

const CLAVE = 'usuarios';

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
  const lista = await recuperarDato(CLAVE);
  return lista ?? [];
};

export const agregarUsuario = async (nombre, edad) => {
  const v = validarUsuario(nombre, edad);
  if (!v.valido) return { ok: false, error: v.error };

  const usuarios = await obtenerUsuarios();
  const nuevo = {
    id: Date.now().toString(),
    nombre: nombre.trim(),
    edad: Number(edad),
  };
  await guardarDato(CLAVE, [...usuarios, nuevo]);
  return { ok: true };
};

export const actualizarUsuario = async (id, nombre, edad) => {
  const v = validarUsuario(nombre, edad);
  if (!v.valido) return { ok: false, error: v.error };

  const usuarios = await obtenerUsuarios();
  const nuevaLista = usuarios.map((u) =>
    u.id === id ? { ...u, nombre: nombre.trim(), edad: Number(edad) } : u
  );
  await guardarDato(CLAVE, nuevaLista);
  return { ok: true };
};

export const eliminarUsuario = async (id) => {
  const usuarios = await obtenerUsuarios();
  await guardarDato(CLAVE, usuarios.filter((u) => u.id !== id));
  return { ok: true };
};