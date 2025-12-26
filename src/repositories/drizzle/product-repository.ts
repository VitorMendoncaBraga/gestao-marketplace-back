import { Product, type Situation } from "@/entities/product.ts";
import type { ProductRepository } from "../product-repository.ts";
import { db } from "@/db/index.ts";
import { schema } from "@/db/schema/schema.ts";
import { and, eq, ilike, SQL } from "drizzle-orm";

export class DrizzleProductRepository implements ProductRepository {
  async create(product: Product): Promise<void> {
    await db.insert(schema.products).values({
      description: product.description,
      price: product.price,
      situation: product.situation,
      title: product.title,
      categories: product.categories,
      userId: product.userId,
      id: product.id
    });
  }
  async delete(id: string): Promise<void> {
    await db.delete(schema.products).where(eq(schema.products.id, id));
  }

  async edit({
    id,
    categories,
    description,
    price,
    situation,
    title,
  }: Product): Promise<void> {
    await db
      .update(schema.products)
      .set({
        categories: categories,
        description,
        price,
        situation,
        title,
      })
      .where(eq(schema.products.id, id));
  }

  async findById(id: string): Promise<Product | null> {
     const products = await db.select().from(schema.products).where(eq(schema.products.id, id)).limit(1)
    const product = products[0]
    if(!product){
        return null
    }
    const foundedProduct = Product.create({
        categories: product.categories,
        description: product.description,
        price: product.price,
        situation: product.situation,
        title: product.title,
        userId: product.userId
    }, product.id)

    return foundedProduct
  }

  async findByTitle(title: string, userId: string): Promise<Product | null> {
    const products = await db.select().from(schema.products).where(eq(schema.products.title, title)).limit(1)
    const product = products[0]
    if(!product){
        return null
    }
    const foundedProduct = Product.create({
        categories: product.categories,
        description: product.description,
        price: product.price,
        situation: product.situation,
        title: product.title,
        userId: product.userId
    }, product.id)

    return foundedProduct
  }

  async findMany(
    page: number,
    userId: string,
    title?: string,
    situation?: Situation
  ): Promise<Product[]> {
    const filters: SQL[] = [eq(schema.products.userId, userId)];
    if (title) {
      filters.push(ilike(schema.products.title, `%${title}%`));
    }
    if (situation) {
      filters.push(eq(schema.products.situation, situation));
    }
    const query = await db
      .select()
      .from(schema.products)
      .where(and(...filters))
      .offset((page - 1) * 20);

    return query.map((result) =>
      Product.create(
        {
          categories: result.categories,
          description: result.description,
          price: result.price,
          situation: result.situation,
          title: result.title,
          userId: result.userId,
        },
        result.id
      )
    );
  }
}
