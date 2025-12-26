import { InMemoryProductRepository } from "@/repositories/in-memory/in-memory-product-repository.js";
import { describe, it, expect, beforeEach } from "vitest";
import { GetAllProductsUseCase } from "./get-all-products.js";
import { Product } from "@/entities/product.js";
import { makeProduct } from "@/entities/factories/product-factory.js";

let productRepository: InMemoryProductRepository;
let sut: GetAllProductsUseCase;

beforeEach(() => {
  productRepository = new InMemoryProductRepository();
  sut = new GetAllProductsUseCase(productRepository);
});

describe("GetAll Product", () => {
  it("should be able to get all products", async () => {
    for (let i = 0; i < 23; i++) {
      const newProduct = makeProduct({ userId: "1" }, String(i));
      await productRepository.create(newProduct);
    }

    const {products} = await sut.execute({
        page: 1,
        userId: "1"
    })

    expect(productRepository.items).toHaveLength(23);
    expect(products).toHaveLength(20)
  });
   it("should be able to get all products pagineted", async () => {
    for (let i = 0; i < 23; i++) {
      const newProduct = makeProduct({ userId: "1" }, String(i));
      await productRepository.create(newProduct);
    }

    const {products} = await sut.execute({
        page: 2,
        userId: "1"
    })

    expect(productRepository.items).toHaveLength(23);
    expect(products).toHaveLength(3)
  });
  it("should be able to get all products filtered by title", async () => {
    for (let i = 0; i < 23; i++) {
      const newProduct = makeProduct({ userId: "1" }, String(i));
      await productRepository.create(newProduct);
    }

    await productRepository.create(makeProduct({
        userId: "1",
        title: "title-example"
    }))

    const {products} = await sut.execute({
        page: 1,
        userId: "1",
        title: "title"
    })

    expect(productRepository.items).toHaveLength(24);
    expect(products).toHaveLength(1)
  });
  it("should be able to get all products filtered by situation", async () => {
    for (let i = 0; i < 23; i++) {
      const newProduct = makeProduct({ userId: "1" }, String(i));
      await productRepository.create(newProduct);
    }

    for(let i = 0; i < 3; i++){
        await productRepository.create(makeProduct({
        userId: "1",
        situation: 'sold'
    }))
    }

    const {products} = await sut.execute({
        page: 1,
        userId: "1",
        situation: 'sold'
    })

    expect(productRepository.items).toHaveLength(26);
    expect(products).toHaveLength(3)
  });
});
