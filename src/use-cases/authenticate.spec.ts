import { InMemoryUserRepository } from "@/repositories/in-memory/in-memory-user-repository.js";
import { describe, it, expect, beforeEach } from "vitest";
import { AuthenticateUseCase } from "./authenticate.js";
import type { UserRepository } from "@/repositories/user-repository.js";
import { User } from "@/entities/user.js";
import { ContentAlreadyExists } from "./errors/content-already-exists.js";
import { hash } from "bcryptjs";

let userRepository: InMemoryUserRepository;
let sut: AuthenticateUseCase;

beforeEach(() => {
  userRepository = new InMemoryUserRepository();
  sut = new AuthenticateUseCase(userRepository);
});

describe("Authenticate Use Case", () => {
  it("should be able to authenticate a user", async () => {
    const newUser = User.create(
      {
        email: "johndoe@email.com",
        name: "John Doe",
        password: await hash("password-example", 10),
      },
      "1"
    );

    await userRepository.create(newUser)

    const {user} = await sut.execute({
        email: "johndoe@email.com",
        password: "password-example",
    })
    expect(user.id).toEqual("1");
  });


});
