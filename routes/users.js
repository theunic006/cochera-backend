import express from 'express'
import { supabase } from '../supabase.js'

import { getUsuarios, postUsuario, putUsuario, deleteUsuario, searchUser } from '../controllers/controllerUser.js'

import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

router.get('/', getUsuarios)
router.post('/', postUsuario)
router.put('/:id', putUsuario)
router.delete('/:id', deleteUsuario)
router.get('/:id', authenticateToken, searchUser )
/*
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('usuario')
      .select('*')
    
    if (error) throw error

    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})
*/
//agregar buscar por id de usuario
/*
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('usuario')
      .select('*')
      .eq('id', req.params.id)
    
    if (error) throw error
    
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}) 
*/
export default router

