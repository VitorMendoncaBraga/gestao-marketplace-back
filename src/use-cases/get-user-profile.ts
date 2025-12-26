import type { UserRepository } from "@/repositories/user-repository.ts";
import { ResourceNotFound } from "./errors/resource-not-found.ts";


interface GetUserProfileUseCaseRequest {
    id: string
}

interface GetUserProfileUseCaseResponse {
    userProfile: {
        name: string,
        email: string
    }
}



export class GetUserProfileUseCase {
    constructor(private userRepository: UserRepository){}

    async execute({id} : GetUserProfileUseCaseRequest) : Promise<GetUserProfileUseCaseResponse>{
        const user = await this.userRepository.findById(id)
        if(!user){
            throw new ResourceNotFound()
        }

        const userProfile = {
            name: user.name,
            email: user.email
        }

        return {
            userProfile
        }
    }
}