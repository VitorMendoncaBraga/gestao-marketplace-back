import { InMemoryProductRepository } from "@/repositories/in-memory/in-memory-product-repository.js";
import { describe, it, expect, beforeEach } from "vitest";
import { DeleteProductUseCase } from "./delete-product.js";
import { Product } from "@/entities/product.js";

let productRepository: InMemoryProductRepository;
let sut: DeleteProductUseCase;

beforeEach(() => {
  productRepository = new InMemoryProductRepository();
  sut = new DeleteProductUseCase(productRepository);
});

describe("Delete Product", () => {
  it("should be able to delete a product", async () => {
    const newProduct = Product.create(
      {
        categories: ["furniture", "beauty"],
        description: "description-example",
        price: 18.99,
        situation: "annunciated",
        title: "title-example",
        userId: "1",
      },
      "1"
    );

    await productRepository.create(newProduct);

    const {product} = await sut.execute({
        productId: '1',
    })

    expect(productRepository.items).toHaveLength(0)
  });
});
