import type { UserRepository } from "@/repositories/user-repository.js";
import { ContentAlreadyExists } from "./errors/content-already-exists.js";
import { User } from "@/entities/user.js";
import {hash} from 'bcryptjs'

interface RegisterUseCaseRequest{
    name: string,
    email: string,
    password: string
}

interface RegisterUseCaseResponse{
    user: User
}

export class RegisterUseCase {
    constructor(private userRepository: UserRepository) {}

    async execute({email,name,password} : RegisterUseCaseRequest) : Promise<RegisterUseCaseResponse> {
        const hasSameEmail = await this.userRepository.findByEmail(email)

        if(hasSameEmail){
            throw new ContentAlreadyExists()
        }   

        const numberOfSalts = 10

        const user = User.create({
            email,
            name,
            password : await hash(password, numberOfSalts)
        })

        await this.userRepository.create(user)

        return {
            user
        }
    }
}