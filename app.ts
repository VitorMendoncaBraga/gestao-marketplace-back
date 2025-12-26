import { userRoutes } from '@/http/routes/user.routes.js'
import express from 'express'
import type { NextFunction, Request, Response } from 'express'
import { ZodError } from 'zod'
import cookieParser from 'cookie-parser'
import { productRoutes } from '@/http/routes/product.routes.js'
import path from 'node:path'
import cors from 'cors'
import { fileURLToPath } from 'node:url' // <--- IMPORTANTE

// --- RECRIANDO __dirname ---
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: 'http://localhost:5173', // A URL exata do seu Frontend
    credentials: true, // Permite que o frontend envie/receba cookies
}))
app.use('/users', userRoutes())
app.use('/products', productRoutes())

// serve para disponibilizar os arquivos nessa rota
app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));;
// Middleware global para pegar os erros que nao são dos Use Cases
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof ZodError) {
        return res.status(400).send({
            message: "Validation error",
            issues: err.format()
        })
    }
    console.log(err)
    return res.status(500).send({
        message: "Internal server error"
    })
})