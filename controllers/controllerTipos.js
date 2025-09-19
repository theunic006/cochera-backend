import { obtenerTipos, insertarTipo, actualizarTipo, eliminarTipo } from '../models/modelTipos.js';

const getTipos = async (req, res) => {
  try {
    const tipos = await obtenerTipos();
    res.json(tipos);  // Responder con los usuarios obtenidos
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};  

const postTipo = async (req, res) => {
  try {
    const { tipo } = req.body;
    const result = await insertarTipo(tipo);
    
    // Enviar la respuesta con los datos insertados
    res.status(201).json({
      message: 'Tipo de vehiculo insertado correctamente',
      tipo: result.tipo,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const putTipo = async (req, res) => {
  try {
    const { id } = req.params;
    const { tipo } = req.body;
    const result = await actualizarTipo(id, tipo);
    
    // Enviar la respuesta con los datos actualizados
    res.json({
      message: 'Tipo de vehiculo actualizado correctamente',
      tipo: result.tipo,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteTipo = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await eliminarTipo(id);
    
    // Enviar la respuesta con el resultado de la eliminación
    res.json({
      message: 'Tipo de vehiculo eliminado correctamente',
      result,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { getTipos, postTipo, putTipo, deleteTipo };