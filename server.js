import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import usersRouter from './routes/users.js'
import loginRouter from './routes/login.js'
import registerRouter from './routes/register.js'
import listaRouter from './routes/lista.js'
import salidaRouter from './routes/salidas.js'
import authRouter from './routes/auth.js'
import tiposRouter from './routes/tipos.js'
import ingresoRouter from './routes/ingreso.js'
import db from './db.js';

dotenv.config()

const app = express()
const port = process.env.PORT || 4000

// CORS configuration
const corsOptions = {
  origin: ['http://localhost:5173', 'http://192.168.18.20:5173'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  optionsSuccessStatus: 200
}

app.use(cors(corsOptions))
app.use(express.json())

app.use('/users', usersRouter)
app.use('/login', loginRouter)
app.use('/register', registerRouter)
app.use('/lista', listaRouter)
app.use('/salida', salidaRouter)
app.use('/auth', authRouter)
app.use('/tipos', tiposRouter)
app.use('/ingreso', ingresoRouter)

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})

