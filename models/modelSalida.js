import { supabase } from '../supabase.js';

const obtenerSalidas = async () => {
  try {
    const { data, error } = await supabase
      .from('salida')
      .select('*');

    if (error) throw error

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

const insertarSalida = async (fechasalida, horasalida, precio, idlogin, tipopago, tipovehiculo, placa, fecha, tiempo, horaingreso) => {
  try {
    const { data, error } = await supabase
      .from('salida')
      .insert([
        {
          fechasalida,
          horasalida,
          precio,
          idlogin,
          tipopago,
          tipovehiculo,
          placa,
          fecha,
          tiempo,
          horaingreso,
        },
      ])
      .select('*');

    if (error) throw error;

    if (!data || data.length === 0) {
      throw new Error('No se pudo insertar la salida, no se recibieron datos.');
    }

    return {
      salida: data[0],
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

export { obtenerSalidas, insertarSalida };  