import express from 'express'
import { supabase } from '../supabase.js'

import { getIngresos, postIngreso, putIngreso, deleteIngreso, getIngresoId, getIngresoIdRegistro } from '../controllers/controllerIngreso.js'


const router = express.Router()

router.get('/', getIngresos); //LISTAR PLACAS DE Ingreso
router.post('/', postIngreso ); //INSERTAR PLACA A Ingreso
router.put('/:id', putIngreso); //EDITAR PLACA DE Ingreso
router.delete('/:id', deleteIngreso); //ELIMINAR PLACA DE Ingreso
router.get('/:id', getIngresoId); //OBTENER PLACA POR ID
router.get('/registro/:idregistro', getIngresoIdRegistro); //OBTENER PLACA POR ID





export default router

