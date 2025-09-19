import { obtenerUsuarios, insertarUsuario, actualizarUsuario, eliminarUsuario, buscarUsuario } from '../models/modelUser.js';

const getUsuarios = async (req, res) => {
  try {
    const usuarios = await obtenerUsuarios();
    res.json(usuarios);  // Responder con los usuarios obtenidos
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};  

const postUsuario = async (req, res) => {
  try {
    const { usuario } = req.body;
    const result = await insertarUsuario(usuario);
    
    // Enviar la respuesta con los datos insertados
    res.status(201).json({
      message: 'Usuario insertado correctamente',
      usuario: result.usuario,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const putUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { usuario } = req.body;
    const result = await actualizarUsuario(id, usuario);
    
    // Enviar la respuesta con los datos actualizados
    res.json({
      message: 'Usuario actualizado correctamente',
      usuario: result.usuario,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await eliminarUsuario(id);
    
    // Enviar la respuesta con el resultado de la eliminación
    res.json({
      message: 'Usuario eliminado correctamente',
      result,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};  

const searchUser = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await buscarUsuario(id);
    
    // Enviar la respuesta con el resultado de la eliminación
    res.json({
      result: result.usuario,
    });

   // console.log(result.usuario)
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { getUsuarios, postUsuario, putUsuario, deleteUsuario, searchUser };