//const express = require('express') //COMMON JS 
import express from 'express' //ECMASCRIPT
import 'dotenv/config'
import router from './router'
import { connectDB } from './configDB/db'
const app = express()
connectDB()

app.use(express.json()) //Leer datos de Formulario
app.use('/',router)

export default app