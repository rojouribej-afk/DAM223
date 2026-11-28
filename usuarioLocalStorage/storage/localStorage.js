
export const guardarDato = async (clave, valor) => {
    try{
        window.localStorage.setItem(clave, JSON.stringify(valor));
        return true;
    } catch(e){
        console.log('Erro al guardar', e)
        return false 
    }
}
export const recuperarDato = async (clave) => {
  try {
    const json = window.localStorage.getItem(clave);
    return json !== null ? JSON.parse(json) : null;
  } catch (e) {
    console.log('Error al recuperar:', e);
    return null;
  }
};

export const eliminarDato = async (clave) => {
  try {
    window.localStorage.removeItem(clave);
    return true;
  } catch (e) {
    console.log('Error al eliminar:', e);
    return false;
  }
};