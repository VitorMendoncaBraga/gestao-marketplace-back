import { db } from "@/db/index.ts";
import type { UserRepository } from "../user-repository.ts";
import { User } from "@/entities/user.ts";
import { schema } from "@/db/schema/schema.ts";
import { eq } from "drizzle-orm";

export class DrizzleUserRepository implements UserRepository {
  async create(user: User): Promise<void> {
    await db.insert(schema.users).values({
        email: user.email,
        name: user.name,
        password: user.password
    })
  }

  async edit(user: User): Promise<void> {
    await db.update(schema.users).set({
        email: user.email,
        name: user.name,
        password: user.password
    }).where(eq(schema.users.id, user.id))
  }

  async findByEmail(email: string): Promise<User | null> {
    const users = await db.select().from(schema.users).where(eq(schema.users.email, email)).limit(1)
    const user = users[0]
    if(!user){
        return null
    }
    const foundedUser = User.create({
       email: user.email,
        name: user.name,
        password: user.password,
        createdAt: user.createdAt
    }, user.id)

    return foundedUser
  }

  async findById(id: string): Promise<User | null> {
    const users = await db
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, id))
      .limit(1)
    
    const user = users[0]

    if(!user){
      return null
    } 
    const foundedUser = User.create({
        email: user.email,
        name: user.name,
        password: user.password,
        createdAt: user.createdAt
    }, user.id)

    return foundedUser 
  }
}
