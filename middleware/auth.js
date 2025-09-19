import { supabase, verifyToken } from '../supabase.js'

export async function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (token == null) return res.sendStatus(401)

  try {
    const decoded = verifyToken(token)
    
    const { data, error } = await supabase
      .from('sesiones')
      .select('*')
      .eq('token', token)
      .single()

    if (error || !data) {
      return res.sendStatus(403)
    }

    const currentDate = new Date()
    const expireDate = new Date(data.fechaexpira)

    if (currentDate > expireDate) {
      return res.status(401).json({ error: 'Token expired' })
    }

    req.userId = decoded.userId
    next()
  } catch (error) {
    return res.sendStatus(403)
  }
}

