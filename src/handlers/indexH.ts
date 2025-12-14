import { Request, Response } from 'express';
import User from "../models/User";

export const createAccount = async (req: Request, res: Response) => {
    //await User.create(req.body) otra forma de registarlo

    //Validar que no se tenga correos duplicados
    const {email}=req.body
    const userExists = await User.findOne({email}) 
    if (userExists) {
        const error = new Error('Ya hay un registro con ese correo')
        return res.status(409).json({error:error.message})
    }

    //Insertando Registro
    const user = new User(req.body)
    await user.save()
    res.status(201).send('Registro guardado correctamente')
    

    console.log(req.body)


}