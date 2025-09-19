import { supabase } from '../supabase.js';
import { DateTime } from 'luxon';
import { obtenerIngresoIdRegistro } from './modelIngreso.js';


const obtenerRegistros = async () => {
  try {
    const { data, error } = await supabase
      .from('registro')
      .select('*');

    if (error) throw error;

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

const obtenerRegistroId = async (id) => {
  try {
    const { data, error } = await supabase
      .from('registro')
      .select('*')
      .eq('id', id);

    if (error) throw error;

    return data[0];
  } catch (error) {
    throw new Error(error.message);
  }
};
const obtenerRegistroPlaca = async (placa) => {
  try {
    const { data, error } = await supabase
      .from('registro')
      .select('*')
      .eq('placa', placa);

    if (error) throw error;

    return data[0];
  } catch (error) {
    throw new Error(error.message);
  }
};

const insertarIngreso = async ({ horaingreso, fechaingreso, idregistro, idtipo, idlogin }) => {
  const { data: ingresoData, error: ingresoError } = await supabase
    .from("ingreso")
    .insert([
      {
        horaingreso,
        fechaingreso,
        idregistro,
        idtipo,
        idlogin,
      },
    ])
    .select();

  if (ingresoError) throw ingresoError;

  return ingresoData[0];
};

const insertarRegistro = async (placa, idlogin) => {
  try {
    // Verificar existencia de registro e ingreso
    const existingRegistro = await obtenerRegistroPlaca(placa);
    const existIngreso = existingRegistro ? await obtenerIngresoIdRegistro(existingRegistro.id) : null;

    const Tplaca = existIngreso ? existIngreso.registro.placa : "vacio";
    const TRplaca = existingRegistro ? existingRegistro.placa : "vacio";

    // Hora y fecha actual
    const horaingreso = DateTime.now().setZone("America/Lima").toFormat("HH:mm:ss");
    const fechaingreso = DateTime.now().setZone("America/Lima").toFormat("yyyy-MM-dd");

    if (placa === Tplaca) {
      return { message: `La placa ya existe en ingreso`, ingreso: existIngreso };
    }

    if (placa === TRplaca) {
      const ingreso = await insertarIngreso({
        horaingreso,
        fechaingreso,
        idregistro: existingRegistro.id,
        idtipo: "3",
        idlogin,
      });
      return { message: "Ingreso insertado correctamente", ingreso };
    }
    // Insertar nuevo registro
    const { data: registroData, error: registroError } = await supabase
      .from("registro")
      .insert([{ placa, idlogin }])
      .select();

    if (registroError) throw registroError;

    // Insertar ingreso relacionado con el nuevo registro
    const ingreso = await insertarIngreso({
      horaingreso,
      fechaingreso,
      idregistro: registroData[0].id,
      idtipo: "3",
      idlogin,
    });

    return {
      message: "Registro e ingreso insertados correctamente",
      registro: registroData[0],
      ingreso,
    };
  } catch (error) {
    throw new Error(error.message);
  }
};


const actualizarRegistro = async (id, placa, tipopersona, prohibir, idtipovehiculo) => {
  try {
    const { data, error } = await supabase
      .from('registro')
      .update({ placa, tipopersona, prohibir, idtipovehiculo })
      .eq('id', id)
      .select()

    if (error) throw error

    return { registro: data[0] };
  } catch (error) {
    throw new Error(error.message);
  }
};

const eliminarRegistro = async (id) => {
  try {
    const { data, error } = await supabase
      .from('registro')
      .delete()
      .eq('id', id)

    if (error) throw error

    return { result: data };
  } catch (error) {
    throw new Error(error.message);
  }
};

export { obtenerRegistros, obtenerRegistroId, obtenerRegistroPlaca, insertarRegistro, actualizarRegistro, eliminarRegistro };
