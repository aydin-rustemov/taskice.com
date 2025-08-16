import {Request} from 'express';
export interface AuthType{
    fullName : string,
    email:string,
    password:string,
    role?:string
}

export interface VerifyEmailType extends Request {
    id:string,
    fullName : string,
    email:string,
}
