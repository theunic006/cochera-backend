import { obtenerLista, obtenerPlaca, editarTodos } from '../models/modelLista.js';
import { DateTime } from 'luxon';

const getLista = async (req, res) => {
  try {
    const lista = await obtenerLista();

    // Calcular el tiempo transcurrido para cada vehículo
    const listaConTP = lista.map((ingreso) => {
      const fechaHoraIngreso = DateTime.fromISO(`${ingreso.fechaingreso}T${ingreso.horaingreso}`, {
        zone: 'America/Lima',
      });
      const horaActual = DateTime.now().setZone('America/Lima');

      // Calcular la diferencia total en días, horas, minutos y segundos
      const diferenciaTiempo = horaActual.diff(fechaHoraIngreso, [
        'days',
        'hours',
        'minutes',
        'seconds',
      ]);

      const dias = Math.floor(diferenciaTiempo.days);
      const horasTotales = dias * 24 + Math.floor(diferenciaTiempo.hours);
      const minutos = Math.floor(diferenciaTiempo.minutes);

      const tiempoEnMinutos = dias * 24 * 60 + horasTotales * 60 + minutos;

      let precio = ingreso.valor;
      let tipo = ingreso.tipo;
      const tiempoTranscurrido = `${dias}d, ${horasTotales}h, ${minutos}m`;

      function calcularPrecio(precioPorHora, dias, horas, minutos) {
        const costoDias = dias * 24 * precioPorHora; // Precio por días
        const costoHoras = horas * precioPorHora; // Precio por horas
        const costoMinutos = minutos > 5 ? precioPorHora : 0; // Precio adicional si >5 minutos

        if (precio < 30) {
          const precioFinal = parseFloat(costoDias) + parseFloat(costoHoras) + parseFloat(costoMinutos);
          return parseFloat(precioFinal).toFixed(2);
        } else {
          return parseFloat(precio).toFixed(2);
        }
      }

      const precioFinal = calcularPrecio(precio, dias, horasTotales, minutos);

      return {
        ...ingreso, // Mantener los campos originales
        tiempo: tiempoTranscurrido, // Tiempo transcurrido
        tiempoEnMinutos,
        precioFinal,
      };
    });

    // Ordenar por precioFinal en orden descendente
    const listaOrdenada = listaConTP.sort((a, b) => a.tiempoEnMinutos - b.tiempoEnMinutos);



    res.json(listaOrdenada);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPlaca = async (req, res) => {
  try {
    const placa = req.params.placa;
    const lista = await obtenerPlaca(placa);
    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const putplaca = async (req, res) => {

  try {
    
    const { id } = req.params;
    const { idregistro, placa, tipopersona, prohibir, idtipo, fechaingreso, horaingreso} = req.body;
    const result = await editarTodos(id, idregistro, placa, tipopersona, prohibir, idtipo, fechaingreso, horaingreso);
    
    // Enviar la respuesta con los da tos actualizados
    res.json({
      message: 'Registro actualizado correctamente',
      registro: result.registro,
      ingreso: result.ingreso,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { getLista, getPlaca, putplaca };