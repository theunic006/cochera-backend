import express from 'express'
import { supabase } from '../supabase.js'

import { getTipos, postTipo, putTipo, deleteTipo } from '../controllers/controllerTipos.js'

const router = express.Router()

router.get('/', getTipos)
router.post('/', postTipo)
router.put('/:id', putTipo)
router.delete('/:id', deleteTipo)

export default router   
