import { InMemoryUserRepository } from "@/repositories/in-memory/in-memory-user-repository.js";
import { describe, it, expect, beforeEach } from "vitest";
import { RegisterUseCase } from "./register.js";
import type { UserRepository } from "@/repositories/user-repository.js";
import { User } from "@/entities/user.js";
import { ContentAlreadyExists } from "./errors/content-already-exists.js";

let userRepository: InMemoryUserRepository;
let sut: RegisterUseCase;

beforeEach(() => {
  userRepository = new InMemoryUserRepository();
  sut = new RegisterUseCase(userRepository);
});

describe("Register Use Case", () => {
  it("should be able to register a user", async () => {
    const user = User.create(
      {
        email: "johndoe@email.com",
        name: "John Doe",
        password: "password-example",
      },
      "1"
    );

    await sut.execute(user);

    expect(userRepository.items).toHaveLength(1);
    expect(user.id).toEqual("1");
  });

  it("should not be able to register a user with the same email", async () => {
    const user = User.create(
      {
        email: "johndoe@email.com",
        name: "John Doe",
        password: "password-example",
      },
      "1"
    );

    await userRepository.create(user);

    expect(async () => {
      await sut.execute({
        email: "johndoe@email.com",
        name: "John Doe",
        password: "password-example",
      });
    }).rejects.toBeInstanceOf(ContentAlreadyExists);
  });
});
