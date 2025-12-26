import { env } from '@/env/index.js'
import type {Request, Response, NextFunction} from 'express'
import jwt from 'jsonwebtoken'
export function verifyJwt(req: Request, res: Response, next: NextFunction){
    const token = req.cookies.authToken
    try{
        const decoded = jwt.verify(token, env.JWT_SECRET) as {id: string}
        req.user = {
            id: decoded.id
        }
        next()
    }
    catch(error){
        return res.status(401).send({
            message: "Unauthorized"
        })
    }
    
}