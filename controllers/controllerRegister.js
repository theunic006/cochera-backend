import {obtenerRegistros,obtenerRegistroId,obtenerRegistroPlaca, insertarRegistro, actualizarRegistro, eliminarRegistro } from '../models/modelRegister.js';

const getRegistros = async (req, res) => {
  try {
    const registros = await obtenerRegistros();
    res.json(registros);  // Responder con los usuarios obtenidos
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getRegistroId = async (req, res) => {
  try {
    const { id } = req.params;
    const registro = await obtenerRegistroId(id);
    res.json(registro);  // Responder con el usuario obtenido
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

const getRegistroPlaca = async (req, res) => {
  try {
    const { placa  } = req.params;
    const registro = await obtenerRegistroPlaca(placa);
    res.json(registro);  // Responder con el usuario obtenido
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

const postRegistro = async (req, res) => {
  try {
    const { placa, idlogin } = req.body;
    
    const result = await insertarRegistro(placa, idlogin);

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const putRegistro = async (req, res) => {
  try {
    const { id } = req.params;
    const { placa, tipopersona, prohibir, idtipovehiculo } = req.body;
    const result = await actualizarRegistro(id, placa, tipopersona, prohibir, idtipovehiculo);
    
    // Enviar la respuesta con los datos actualizados
    res.json({
      message: 'Registro actualizado correctamente',
      registro: result.registro,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteRegistro = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await eliminarRegistro(id);
    
    // Enviar la respuesta con el resultado de la eliminación
    res.json({
      message: 'Registro eliminado correctamente',
      result,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { getRegistros,getRegistroId,getRegistroPlaca, postRegistro, putRegistro, deleteRegistro };