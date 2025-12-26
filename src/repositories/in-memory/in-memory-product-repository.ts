import type { Product, Situation } from "@/entities/product.js";
import type { ProductRepository } from "../product-repository.js";

export class InMemoryProductRepository implements ProductRepository {
  items: Product[] = [];

  async create(product: Product): Promise<void> {
    this.items.push(product);
  }

  async delete(id: string): Promise<void> {
    this.items = this.items.filter((item) => item.id != id);
  }

  async edit(product: Product): Promise<void> {
    const productIndex = await this.items.findIndex((item) => item.id == product.id);
    this.items[productIndex] = product;
  }

  async findById(id: string): Promise<Product | null> {
    const product = this.items.find((item) => item.id == id);
    if (!product) {
      return null;
    }
    return product;
  }

  async findByTitle(title: string, userId: string): Promise<Product | null> {
    const product = this.items.find((item) => item.title == title && item.userId == userId);
    if (!product) {
      return null;
    }
    return product;
  }

  async findMany(page: number, userId: string, title?: string, situation?: Situation): Promise<Product[]> {
    if(title && situation){
      return this.items.filter((item) => item.situation == situation && item.title.toLowerCase().includes(title.toLowerCase()) && item.userId == userId).slice((page - 1) * 20, page * 20)
    }

    if(title){
      return this.items.filter((item) => item.title.includes(title) && item.userId == userId).slice((page - 1) * 20, page * 20)
    }

    if(situation){
      return this.items.filter((item) => item.situation == situation && item.userId == userId).slice((page - 1) * 20, page * 20)
    }

    return this.items.filter((item) => item.userId == userId).slice((page - 1) * 20, page * 20)

  }
}
