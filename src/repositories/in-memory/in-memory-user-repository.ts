import type { User } from "@/entities/user.js";
import type { UserRepository } from "../user-repository.js";

export class InMemoryUserRepository implements UserRepository {
  items: User[] = [];

  async create(user: User): Promise<void> {
    await this.items.push(user);
  }

  async edit(user: User): Promise<void> {
    const userIndex = this.items.findIndex((item) => item.id == user.id);
    this.items[userIndex] = user;
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.items.find((item) => item.id == id);
    if (!user) {
      return null;
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.items.find((item) => item.email == email);
    if (!user) {
      return null;
    }

    return user;
  }

  
}
