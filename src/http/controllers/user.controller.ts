import type { AuthenticateUseCase } from "@/use-cases/authenticate.js";
import { ContentAlreadyExists } from "@/use-cases/errors/content-already-exists.js";
import type { RegisterUseCase } from "@/use-cases/register.js";
import type { Request, Response } from "express";
import z from "zod";
import jwt from "jsonwebtoken";
import { env } from "@/env/index.js";
import { InvalidCredentials } from "@/use-cases/errors/invalid-credentials.js";
import type { GetUserProfileUseCase } from "@/use-cases/get-user-profile.ts";
import { ResourceNotFound } from "@/use-cases/errors/resource-not-found.ts";

const RegisterRequestSchema = z.object({
  name: z.string().nonempty().nonoptional(),
  email: z.email().nonempty().nonoptional(),
  password: z.string().min(6).nonempty().nonoptional(),
});

const AuthenticateRequestSchema = z.object({
  email: z.email().nonempty().nonoptional(),
  password: z.string().min(6).nonempty().nonoptional(),
});

export class UserController {
  constructor(
    private registerUseCase: RegisterUseCase,
    private authenticateUseCase: AuthenticateUseCase,
    private getUserProfileUseCase: GetUserProfileUseCase
  ) {}

  async register(req: Request, res: Response) {
    const { email, name, password } = RegisterRequestSchema.parse(req.body);

    try {
      const { user } = await this.registerUseCase.execute({
        email,
        name,
        password,
      });
      return res.status(201).send({
        user,
      });
    } catch (error) {
      if (error instanceof ContentAlreadyExists) {
        return res.status(409).send({
          error: "User already exists",
        });
      }
    }
  }
  async authenticate(req: Request, res: Response) {
    const { email, password } = AuthenticateRequestSchema.parse(req.body);

    try {
      const { user } = await this.authenticateUseCase.execute({
        email,
        password,
      });

      const token = jwt.sign(
        {
          id: user.id,
        },
        env.JWT_SECRET,
        {
          expiresIn: "7d", // 7 days
        }
      );

      res.cookie("authToken", token, {
        maxAge: 604800000,
        httpOnly: true,
      });

      return res.status(200).send({
        token,
      });
    } catch (error) {
      if (error instanceof InvalidCredentials) {
        return res.status(401).send({
          error: "Invalid credentials",
        });
      }

      throw error;
    }
  }

  async getProfile(req: Request, res: Response) {
    try {
      if (!req.user?.id) {
        return res.status(401).send({
          error: "Unauthorized",
        });
      }
      const { id } = req.user;
      const { userProfile } = await this.getUserProfileUseCase.execute({ id });
      return res.status(200).send({ userProfile });
    } catch (error) {
        if(error instanceof ResourceNotFound){
            return res.status(404).send({
                error: error.message
            })
        }
        
        throw error
    }
  }
}
