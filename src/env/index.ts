import 'dotenv/config'
import z from 'zod'

const envSchema = z.object({
    PORT: z.coerce.number(),
    JWT_SECRET: z.string(),
})

const _env = envSchema.safeParse(process.env)

if(!_env.success){
    throw new Error("Enviroment variables must be initialized")
}
export const env = _env.data

