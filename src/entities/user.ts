import { Entity } from "@/core/entity.js";
import type { Optional } from "@/types/optional.js";
import { randomUUID } from "node:crypto";

interface IUser {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

export class User extends Entity<IUser> {
  get name() {
    return this.props.name;
  }

  get email() {
    return this.props.email;
  }

  get password() {
    return this.props.password;
  }

  

  static create(
    { email, name, password }: Optional<IUser, "createdAt">,
    id?: string
  ) {
    return new User(
      { name, email, password, createdAt: new Date() },
      id ?? randomUUID()
    );
  }
}
