import { pgEnum, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";



export const users = pgTable('users', {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({length: 20}).notNull(),
    email: varchar({ length: 255}).notNull().unique(),
    password: varchar({length: 255}).notNull(),
    createdAt: timestamp().defaultNow().notNull(),

})