
import { supabase } from '../supabase.js'
import { DateTime } from 'luxon';

const obtenerTipos = async () => {
    try {
        const { data, error } = await supabase
          .from('tipovehiculo')
          .select('*');
    
        if (error) throw error;
    
        return data;
      } catch (error) {
        throw new Error(error.message);
      }
  };

  const insertarTipo = async (tipo) => {
    try {
      const { data, error } = await supabase
        .from('tipovehiculo')
        .insert([
          { tipo }
        ])
        .select();
  
      if (error) throw error;
  
      return { tipo: data[0] };
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const actualizarTipo = async (id, tipo) => {
    try {
      const { data, error } = await supabase
        .from('tipovehiculo')
        .update({ tipo })
        .eq('id', id)
        .select();
  
      if (error) throw error;
  
      return { tipo: data[0] };
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const eliminarTipo = async (id) => {
    try {
      const { data, error } = await supabase
        .from('tipovehiculo')
        .delete()
        .eq('id', id);
  
      if (error) throw error;
  
      return { result: data };
    } catch (error) {
      throw new Error(error.message);
    }
  };

  export { obtenerTipos, insertarTipo, actualizarTipo, eliminarTipo };