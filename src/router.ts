import { Router } from 'express'
import User from './models/User'
import { createAccount } from './handlers/indexH'

const router = Router()
//Routing

router.get('/', (req, res) => {
    res.send('Hola Mundo')
})
//Routing
router.get('/blog', (req, res) => {
    res.send('Hola Blog')
})

/** Autenticacion y registro */
router.post('/auth/register', createAccount)

export default router