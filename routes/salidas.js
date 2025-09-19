import express from 'express'
import { supabase } from '../supabase.js'

import { getSalida,postSalida} from '../controllers/controllerSalida.js';


const router = express.Router()

//LISTAR PLACAS DE REGISTRO
router.get('/', getSalida)
router.post('/', postSalida)
export default router

