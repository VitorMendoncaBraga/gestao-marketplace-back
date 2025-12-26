import {
  Product,
  type Categories,
  type Situation,
} from "@/entities/product.js";
import type { ProductRepository } from "@/repositories/product-repository.js";
import { ContentAlreadyExists } from "./errors/content-already-exists.js";

interface CreateProductUseCaseRequest {
  title: string;
  price: number;
  description: string;
  situation: Situation;
  categories: Categories[];
  userId: string
  id?: string;
}

interface CreateProductUseCaseResponse {
  product: Product;
}

export class CreateProductUseCase {
  constructor(private productRepository: ProductRepository) {}

  async execute({
    title,
    categories,
    description,
    price,
    situation,
    userId,
    id,
  }: CreateProductUseCaseRequest): Promise<CreateProductUseCaseResponse> {
    const productAlreadyExists = await this.productRepository.findByTitle(
      title, userId
    );
    if (productAlreadyExists) {
      throw new ContentAlreadyExists();
    }

    const product = Product.create(
      {
        categories,
        description,
        price,
        situation,
        title,
        userId
      },
      id
    );

    await this.productRepository.create(product);

    return {
      product,
    };
  }
}
