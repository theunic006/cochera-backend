import express from 'express'
import { supabase } from '../supabase.js'


import { getRegistros, getRegistroId, getRegistroPlaca, postRegistro, putRegistro, deleteRegistro   } from '../controllers/controllerRegister.js';

const router = express.Router()

router.get('/', getRegistros); //LISTAR PLACAS DE REGISTRO
router.post('/', postRegistro ); //INSERTAR PLACA A REGISTRO
router.put('/:id', putRegistro); //EDITAR PLACA DE REGISTRO
router.delete('/:id', deleteRegistro); //ELIMINAR PLACA DE REGISTRO
router.get('/:id', getRegistroId); //OBTENER PLACA POR ID
router.get('/placa/:placa', getRegistroPlaca);
export default router

