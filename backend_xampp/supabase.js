import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

dotenv.config()

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_KEY
const jwtSecret = process.env.JWT_SECRET

if (!supabaseUrl || !supabaseKey || !jwtSecret) {
  throw new Error('Missing Supabase URL, Key, or JWT Secret')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

export async function hashPassword(password) {
  return bcrypt.hash(password, 10)
}

export async function comparePasswords(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword)
}

export function generateToken(userId) {
  return jwt.sign({ userId }, jwtSecret, { expiresIn: '1d' })
}

export function verifyToken(token) {
  return jwt.verify(token, jwtSecret)
}

