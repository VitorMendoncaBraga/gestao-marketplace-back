import type { Product, Situation } from "@/entities/product.js";
import type { ProductRepository } from "@/repositories/product-repository.js";

interface GetAllProductsUseCaseRequest {
    page: number
    userId: string
    title?: string | undefined
    situation?: Situation  | undefined
}

interface GetAllProductsUseCaseResponse {
    products: Product[]
}

export class GetAllProductsUseCase {
    constructor(private productRepository: ProductRepository){}

    async execute({page,situation,title,userId}: GetAllProductsUseCaseRequest): Promise<GetAllProductsUseCaseResponse>{
        const products = await this.productRepository.findMany(page, userId, title, situation)
        return {
            products
        }
    }
}