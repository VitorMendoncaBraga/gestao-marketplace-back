import type { Product, Situation } from "@/entities/product.js";

export interface ProductRepository {
    create(product: Product) : Promise<void>
    edit(product: Product): Promise<void>
    delete(id: string): Promise<void>
    findById(id: string): Promise<Product | null>
    findByTitle(title: string, userId: string): Promise<Product | null>
    findMany(page: number, userId: string, title?: string, situation?: Situation): Promise<Product[]>
}