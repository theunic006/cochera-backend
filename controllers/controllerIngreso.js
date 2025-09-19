import { obtenerIngresos, obtenerIngresoId, insertarIngreso, actualizarIngreso, eliminarIngreso, obtenerIngresoIdRegistro } from '../models/modelIngreso.js';

const getIngresos = async (req, res) => {
  try {
    const ingresos = await obtenerIngresos();
    res.json(ingresos);  // Responder con los ingresos obtenidos
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getIngresoId = async (req, res) => {
    try {
      const { id } = req.params;
      const ingreso = await obtenerIngresoId(id);
      res.json(ingreso);  // Responder con el ingreso obtenido
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

const getIngresoIdRegistro = async (req, res) => {
  try {
    const { idregistro } = req.params;
    const ingreso = await obtenerIngresoIdRegistro(idregistro);
    res.json(ingreso);  // Responder con el ingreso obtenido
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
  

const postIngreso = async (req, res) => {
  try {
    const { placa, idlogin } = req.body;
    const result = await insertarIngreso(placa, idlogin);
    
    // Enviar la respuesta con los datos insertados
    res.status(201).json({
      message: 'Ingreso e ingreso insertados correctamente',
      ingreso: result.ingreso,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const putIngreso = async (req, res) => {
  try {
    const { id } = req.params;
    const { placa, tipopersona, prohibir, idtipovehiculo } = req.body;
    const result = await actualizarIngreso(id, placa, tipopersona, prohibir, idtipovehiculo);
    
    // Enviar la respuesta con los datos actualizados
    res.json({
      message: 'Ingreso actualizado correctamente',
      ingreso: result.ingreso,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteIngreso = async (req, res) => {
  try {

    const { id } = req.params;
    const result = await eliminarIngreso(id);
    
    // Enviar la respuesta con el resultado de la eliminación
    res.json({
      message: 'Ingreso eliminado correctamente',
      result,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { getIngresos, postIngreso, putIngreso, deleteIngreso , getIngresoId, getIngresoIdRegistro};