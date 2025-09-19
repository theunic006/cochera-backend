import { obtenerSalidas, insertarSalida } from '../models/modelSalida.js';
import { eliminarIngreso } from '../models/modelIngreso.js';


const getSalida = async (req, res) => {
    try {
      const salidas = await obtenerSalidas();
      res.json(salidas);  // Responder con los usuarios obtenidos
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

const postSalida = async (req, res) => {
  try {
   
    const { id, fechasalida, horasalida, precio, idlogin, tipopago, tipovehiculo, placa, fecha, tiempo, horaingreso } = req.body;
    const result = await insertarSalida( fechasalida, horasalida, precio, idlogin, tipopago, tipovehiculo, placa, fecha, tiempo, horaingreso);


    try {
      await eliminarIngreso( id ); // Llama al controlador con idregistro
    } catch (deleteError) {
      console.error('Error eliminando ingreso:', deleteError.message);
    }
    
    // Verificar si result es nulo antes de acceder a sus propiedades
    res.status(201).json({
        message: 'Salida insertada correctamente',
        salida: result.salida,
    });
  } catch (error) {
    console.error('Error en postSalida:', error); // Registro del error
    res.status(500).json({ error: error.message });
  }
};


export { getSalida, postSalida };