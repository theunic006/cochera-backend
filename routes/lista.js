import express from 'express'
import { supabase } from '../supabase.js'

import { getLista, getPlaca, putplaca} from '../controllers/controllerLista.js';


const router = express.Router()

//LISTAR PLACAS DE REGISTRO
router.get('/', getLista)
router.get('/:placa', getPlaca)
router.put('/:id', putplaca)

export default router

