import type { User } from "@/entities/user.js";
import type { UserRepository } from "@/repositories/user-repository.js";
import { InvalidCredentials } from "./errors/invalid-credentials.js";
import { compare } from "bcryptjs";

interface AuthenticateUseCaseRequest {
    email: string,
    password: string
}

interface AuthenticateUseCaseResponse {
    user: User
}

export class AuthenticateUseCase {
    constructor(private userRepository: UserRepository) { }

    async execute({email,password} : AuthenticateUseCaseRequest) : Promise<AuthenticateUseCaseResponse>{
        const user = await this.userRepository.findByEmail(email)
        if(!user){
            throw new InvalidCredentials()
        }

        const doesPasswordMatches = await compare(password, user.password)
        if(!doesPasswordMatches){
            throw new InvalidCredentials()
        }

        return {
            user
        }


    }
}