import { InMemoryProductRepository } from "@/repositories/in-memory/in-memory-product-repository.js";
import { describe, it, expect, beforeEach } from "vitest";
import { EditProductUseCase } from "./edit-product.js";
import { Product } from "@/entities/product.js";

let productRepository: InMemoryProductRepository;
let sut: EditProductUseCase;

beforeEach(() => {
  productRepository = new InMemoryProductRepository();
  sut = new EditProductUseCase(productRepository);
});

describe("Edit Product", () => {
  it("should be able to edit a product", async () => {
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
        id: '1',
        categories: ["furniture"],
        description: "description-example",
        price: 27.99,
        situation: "sold",
        title: "title-example",
    })

    expect(productRepository.items[0]).toMatchObject({
        id: '1',
        categories: ["furniture"],
        description: "description-example",
        price: 27.99,
        situation: "sold",
        title: "title-example",
    })
  });
});
