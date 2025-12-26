import { pgTable, uuid, varchar, timestamp, integer, pgEnum  } from "drizzle-orm/pg-core";
import { users } from "./users.ts";

export const situationEnum = pgEnum("situation", [
  "sold",
  "annunciated",
]);

export const categoriesEnum = pgEnum("categories", [
  "furniture",
  "toy",
  "sport",
  "food",
  "clothing",
  "electronics",
  "beauty",
  "cleaning",
  "books",
  "automotive",
  "pet",
  "office",
  "garden",
  "health",
]);

export const products = pgTable("products", {
  id: uuid().primaryKey().defaultRandom(),
  title: varchar({ length: 20 }).notNull(),
  description: varchar({ length: 255 }).notNull(),
  price: integer("price").notNull(),
  situation: situationEnum("situation").notNull(),
  categories: categoriesEnum('categories').array().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  userId: uuid().references(() => users.id).notNull()
}); 
