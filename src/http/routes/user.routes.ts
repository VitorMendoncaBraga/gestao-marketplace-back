import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";
import { RegisterUseCase } from "@/use-cases/register.js";
import { InMemoryUserRepository } from "@/repositories/in-memory/in-memory-user-repository.js";
import { AuthenticateUseCase } from "@/use-cases/authenticate.js";
import { verifyJwt } from "@/middleware/verify-jwt.js";
import { DrizzleUserRepository } from "@/repositories/drizzle/user-repository.ts";
import { GetUserProfileUseCase } from "@/use-cases/get-user-profile.ts";

const userRepository = new DrizzleUserRepository()

const registerUseCase = new RegisterUseCase(userRepository)
const authenticateUseCase = new AuthenticateUseCase(userRepository)
const getUserProfileUseCase = new GetUserProfileUseCase(userRepository)

const userController = new UserController(registerUseCase, authenticateUseCase, getUserProfileUseCase)

export function userRoutes(){
    const router = Router()
    router.post('/register', (req, res) => userController.register(req, res))
    router.post('/auth', (req, res) => userController.authenticate(req, res))
    router.get('/', verifyJwt ,  (req, res) => {
        return res.send({
            message: "OK"
        })
    } )
    router.get('/me', verifyJwt, (req, res) => userController.getProfile(req, res))

    return router
} 