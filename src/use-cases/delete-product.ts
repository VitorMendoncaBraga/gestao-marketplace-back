import type { Product } from "@/entities/product.js";
import type { ProductRepository } from "@/repositories/product-repository.js";
import { ResourceNotFound } from "./errors/resource-not-found.js";

interface DeleteProductUseCaseRequest {
    productId: string
}

interface DeleteProductUseCaseResponse {
    product: Product
}

export class DeleteProductUseCase {
    constructor(private productRepository: ProductRepository){}

    async execute({productId} : DeleteProductUseCaseRequest) : Promise<DeleteProductUseCaseResponse>{
        const product = await this.productRepository.findById(productId)
        if(!product){
            throw new ResourceNotFound()
        }
        await this.productRepository.delete(productId)

        return {
            product
        }
    }
}