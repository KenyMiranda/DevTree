import mongoose, { Schema } from "mongoose";


export interface IUser{
    name : string
    email: string
    password:string
}
const userSchema = new Schema({
    name:{
        type: String,
        required : true, //obligatorio
        trim : true //elimina espacios al inicio y al final
    },
    email:{
        type: String,
        required : true,
        trim : true,
        unique : true // Evita dos usuarios con el mismo email
    },
    password:{
        type: String,
        required : true,
        trim : true
    }
})

const User = mongoose.model<IUser>('User',userSchema)
export default User