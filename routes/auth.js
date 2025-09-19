import express from 'express'
import { supabase, hashPassword, comparePasswords, generateToken } from '../supabase.js'

const router = express.Router()

router.post('/register', async (req, res) => {

  const { nombre, usuario, password } = req.body

  try {
    const hashedPassword = await hashPassword(password)
    const fechacreacion = new Date().toISOString()

    const { data, error } = await supabase
      .from('usuario')
      .insert([
        { nombre, usuario, password: hashedPassword, fechacreacion, estado: 'activo', fechaupdate: fechacreacion }
      ])
      .select()

    if (error) throw error

    res.status(201).json({ message: 'User registered successfully', user: data[0] })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/login', async (req, res) => {
  const { usuario, password } = req.body

  try {
    const { data, error } = await supabase
      .from('usuario')
      .select('*')
      .eq('usuario', usuario)
      .single()

    if (error) throw error

    if (!data) {
      return res.status(404).json({ error: 'No existe el Usuario' })
    }

    const isPasswordValid = await comparePasswords(password, data.password)

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Contraseña Invalida' })
    }

    const token = generateToken(data.id)
    const fechacreacion = new Date().toISOString()
    const fechaexpira = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 1 day from now

    const { error: sessionError } = await supabase
      .from('sesiones')
      .insert([
        { idusuario: data.id, token, fechacreacion, fechaexpira }
      ])

    if (sessionError) throw sessionError

    res.json({ 
      message: 'Inicio de sesión exitosa', 
      token,
      user: {
        id: data.id,
        nombre: data.nombre,
        usuario: data.usuario,
        empresa: data.empresa,
        idcategoria: data.idcategoria
      } 
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

