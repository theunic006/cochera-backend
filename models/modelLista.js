import { supabase } from '../supabase.js';
import { DateTime } from 'luxon';

const obtenerLista = async () => {
  try {
    const { data, error } = await supabase
      .rpc('listaringreso');

    if (error) throw error

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

const obtenerPlaca = async (idplaca) => {
  try {
    const { data, error } = await supabase
      .rpc('obtener_placa', { idplaca });

    if (error) throw error;

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

const editarTodos = async (id,idregistro, placa, tipopersona, prohibir,idtipo, fechaingreso, horaingreso) => {
  try {

    const { data: dataRegistro, error: errorRegistro } = await supabase
      .from('registro')
      .update({ placa, tipopersona, prohibir, idtipo })
      .eq('id', idregistro)
      .select()

    if (errorRegistro) throw errorRegistro;

    const { data: dataIngreso, error: errorIngreso } = await supabase
      .from('ingreso')
      .update({ fechaingreso, horaingreso, idtipo })
      .eq('idregistro', idregistro)
      .select()

    if (errorIngreso) throw errorIngreso;


    return { registro: dataRegistro[0], ingreso: dataIngreso[0] };
  } catch (error) {
    throw new Error(error.message);
  }
};
export { obtenerLista, obtenerPlaca, editarTodos };
