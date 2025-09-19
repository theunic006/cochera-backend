
import { supabase } from '../supabase.js'
import { authenticateToken } from '../middleware/auth.js'


const obtenerUsuarios = async () => {
    try {
        const { data, error } = await supabase
          .from('usuario')
          .select('*');
    
        if (error) throw error;
    
        return data;
      } catch (error) {
        throw new Error(error.message);
      }
  };

  const insertarUsuario = async (usuario) => {
    try {
      const { data, error } = await supabase
        .from('usuario')
        .insert([
          { nombre: usuario.nombre, apellido: usuario.apellido, email: usuario.email, password: usuario.password, id: usuario.id }
        ])
        .select();
  
      if (error) throw error;
  
      return { usuario: data[0] };
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const actualizarUsuario = async (id, usuario) => {
    try {
      const { data, error } = await supabase
        .from('usuario')
        .update({ nombre: usuario.nombre, apellido: usuario.apellido, email: usuario.email, password: usuario.password, id: usuario.id })
        .eq('id', id)
        .select();
  
      if (error) throw error;
  
      return { usuario: data[0] };
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const eliminarUsuario = async (id) => {
    try {
      const { data, error } = await supabase
        .from('usuario')
        .delete()
        .eq('id', id);
  
      if (error) throw error;
  
      return { result: data };
    } catch (error) {
      throw new Error(error.message);
    }
  };    

  const buscarUsuario = async (id) => {
    try {
      const { data, error } = await supabase
        .from('usuario')
        .select('*')
        .eq('id', id);
  
      if (error) throw error;
  
      return { usuario: data };
    } catch (error) {
      throw new Error(error.message);
    }
  };


  export { obtenerUsuarios, insertarUsuario, actualizarUsuario, eliminarUsuario, buscarUsuario };