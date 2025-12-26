import type { Categories, Product, Situation } from "@/entities/product.js";
import type { ProductRepository } from "@/repositories/product-repository.js";
import { ResourceNotFound } from "./errors/resource-not-found.js";

interface EditProductUseCaseRequest {
  id: string;
  title: string;
  price: number;
  description: string;
  situation: Situation;
  categories: Categories[];
}

interface EditProductUseCaseResponse {
  product: Product;
}

export class EditProductUseCase {
  constructor(private productRepository: ProductRepository) {}

  async execute({
    categories,
    description,
    id,
    price,
    situation,
    title,
  }: EditProductUseCaseRequest): Promise<EditProductUseCaseResponse> {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new ResourceNotFound();
    }
    product.categories = categories;
    product.description = description;
    product.price = price;
    product.situation = situation;
    product.title = title;

    await this.productRepository.edit(product);

    return {
      product,
    };
  }
}
