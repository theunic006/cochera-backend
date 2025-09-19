import { supabase } from '../supabase.js';
import { DateTime } from 'luxon';

const obtenerIngresos = async () => {
  try {
    const { data, error } = await supabase
      .from('ingreso')
      .select('*');

    if (error) throw error;

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

const obtenerIngresoId = async (id) => {
  try {
    const { data, error } = await supabase
      .from('ingreso')
      .select('*')
      .eq('id', id);

    if (error) throw error;

    return data[0];
  } catch (error) {
    throw new Error(error.message);
  }
};

const obtenerIngresoIdRegistro = async (idregistro) => {
  try {
    const { data, error } = await supabase
    .from('ingreso')
    .select(` *, registro ( * ) `)
    .eq('idregistro', idregistro);

    return data[0];
  } catch (error) {
    throw new Error(error.message);
  }
};

const insertarIngreso = async (placa, idlogin) => {
  try {
    const existingIngreso = await obtenerIngresoId(placa);
    if (existingIngreso.placa== placa) {
      return { message: `La placa ya existe`, id: existingIngreso.id };
    } else {

      const { data, error } = await supabase
        .from('ingreso')
        .insert([
          { placa, idlogin }
        ])
        .select()

      if (error) throw error
      const idIngreso = data[0].id;

      const horaingreso = DateTime.now().setZone('America/Lima').toFormat('HH:mm:ss');
      const fechaingreso = new Date().toISOString().split('T')[0]; // Obtiene la fecha actual (YYYY-MM-DD)

      const { data: ingresoData, error: ingresoError } = await supabase
        .from('ingreso')
        .insert([
          {
            horaingreso,
            fechaingreso,
            idIngreso,
            idtipo: '3',  // 3 es el id de tipo de auto (NUEVO)
            idlogin,
          }
        ])
        .select();

      if (ingresoError) throw ingresoError;

      return {
        ingreso: data[0],
        ingreso: ingresoData[0],
      };
    }

  } catch (error) {
    throw new Error(error.message);
  }
};

const actualizarIngreso = async (id, placa, tipopersona, prohibir, idtipovehiculo) => {
  try {
    const { data, error } = await supabase
      .from('ingreso')
      .update({ placa, tipopersona, prohibir, idtipovehiculo })
      .eq('id', id)
      .select()

    if (error) throw error

    return { ingreso: data[0] };
  } catch (error) {
    throw new Error(error.message);
  }
};

const eliminarIngreso = async (id) => {
  try {
    const { data, error } = await supabase
      .from('ingreso')
      .delete()
      .eq('id', id)

    if (error) throw error

    return { result: data };
  } catch (error) {
    throw new Error(error.message);
  }
};  // Responder con el usuario obtenido

export { obtenerIngresos, obtenerIngresoId, insertarIngreso, actualizarIngreso, eliminarIngreso, obtenerIngresoIdRegistro };