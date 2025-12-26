import { InMemoryProductRepository } from "@/repositories/in-memory/in-memory-product-repository.js";
import { describe, it, expect, beforeEach } from "vitest";
import { CreateProductUseCase } from "./create-product.js";
import { Product } from "@/entities/product.js";
import { ContentAlreadyExists } from "./errors/content-already-exists.js";

let productRepository: InMemoryProductRepository;
let sut: CreateProductUseCase;

beforeEach(() => {
  productRepository = new InMemoryProductRepository();
  sut = new CreateProductUseCase(productRepository);
});

describe("Create Product", () => {
  it("should be able to create a product", async () => {
    const newProduct = Product.create(
      {
        categories: ["furniture", "books", "office"],
        description: "description-example",
        price: 17.99,
        situation: "annunciated",
        title: "title-example",
        userId: "1",
      },
      "1"
    );

    await sut.execute(newProduct);
    expect(productRepository.items).toHaveLength(1);
  });
  it("should not be able to create a product with the same name", async () => {
    const newProduct = Product.create(
      {
        categories: ["furniture", "books", "office"],
        description: "description-example",
        price: 17.99,
        situation: "annunciated",
        title: "title-example",
        userId: "1",
      },
      "1"
    );
    await productRepository.create(newProduct);

    expect(async () => {
      await sut.execute({
        categories: ["furniture", "books", "office"],
        description: "description-example",
        price: 17.99,
        situation: "annunciated",
        title: "title-example",
        userId: "1",
      });
    }).rejects.toBeInstanceOf(ContentAlreadyExists);
  });
});
