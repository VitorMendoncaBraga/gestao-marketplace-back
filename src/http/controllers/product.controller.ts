import type { CreateProductUseCase } from "@/use-cases/create-product.js";
import type { DeleteProductUseCase } from "@/use-cases/delete-product.js";
import type { EditProductUseCase } from "@/use-cases/edit-product.js";
import { ContentAlreadyExists } from "@/use-cases/errors/content-already-exists.js";
import { ResourceNotFound } from "@/use-cases/errors/resource-not-found.js";
import type { GetAllProductsUseCase } from "@/use-cases/get-all-products.js";
import type { Request, Response } from "express";
import path from "node:path";
import { ZodError } from "zod";
import fs from "node:fs";
import {
  CreateProductBodySchema,
  DeleteProductParamsSchema,
  EditProductBodySchema,
  EditProductParamsSchema,
  GetAllProductsQuerySchema,
  ImageFileSchema,
} from "./validations/zod.ts";

export class ProductController {
  constructor(
    private createProductUseCase: CreateProductUseCase,
    private editProductUseCase: EditProductUseCase,
    private deleteProductUseCase: DeleteProductUseCase,
    private getAllProductUseCase: GetAllProductsUseCase
  ) {}

  async createProduct(req: Request, res: Response) {
    try {
      const { categories, description, price, situation, title } =
        CreateProductBodySchema.parse(req.body);
      const fileData = ImageFileSchema.parse(req.file);
      if (!req.user) {
        return res.status(401).send({
          error: "Unauthorized",
        });
      }

      if (!req.file) {
        throw new ZodError([
          {
            code: "custom",
            path: ["image"],
            message: "Image is required",
          },
        ]);
      }

      const tempPath = req.file.path;

      const { product } = await this.createProductUseCase.execute({
        categories,
        description,
        price,
        situation,
        title,
        userId: req.user.id,
      });

      const newFileName = `${product.id}.jpg`; // Ex: uuid-1234.jpg
      const newPath = path.resolve("uploads", newFileName);
      fs.renameSync(tempPath, newPath);
      // const imageUrl = `${process.env.APP_URL}/uploads/${newFileName}`;

      return res.status(201).send({
        product,
      });
    } catch (error) {
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }

      if (error instanceof ZodError) {
        return res.status(400).send({
          message: "Validation error",
          issues: error.format(),
        });
      }

      if (error instanceof ContentAlreadyExists) {
        return res.status(409).send({
          error: "Product with the same title already exists",
        });
      }

      throw error;
    }
  }

  async editProduct(req: Request, res: Response) {
    try {
      const { categories, description, price, situation, title } =
        EditProductBodySchema.parse(req.body);
      const { id } = EditProductParamsSchema.parse(req.params);

      const { product } = await this.editProductUseCase.execute({
        categories,
        description,
        id,
        price,
        situation,
        title,
      });

      const uploadDir = path.resolve("uploads");

      if (req.file) {
        // PASSO 1: Encontrar e apagar a imagem ANTIGA.
        // Como não sabemos a extensão antiga (.jpg? .png?), precisamos procurar.

        // Lê a pasta uploads e procura um arquivo que comece com o ID do produto
        const files = fs.readdirSync(uploadDir);
        const oldFile = files.find((file) => file.startsWith(id));

        if (oldFile) {
          const oldFilePath = path.resolve(uploadDir, oldFile);
          // Apaga o arquivo velho para não acumular lixo
          fs.unlinkSync(oldFilePath);
          console.log(`Imagem antiga apagada: ${oldFile}`);
        }

        // PASSO 2: Renomear a NOVA imagem temp para ter o ID do produto.
        const tempPath = req.file.path;
        const newExtension = path.extname(req.file.originalname); // Ex: .png
        const newFileName = `${id}${newExtension}`; // Ex: uuid-123.png
        const newPath = path.resolve(uploadDir, newFileName);

        // Move/Renomeia o arquivo temporário do Multer para o nome final
        fs.renameSync(tempPath, newPath);
      }

      return res.status(200).send({
        product,
      });
    } catch (error) {
      
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }

      if (error instanceof ResourceNotFound) {
        return res.status(404).send({
          error: error.message,
        });
      }

      if (error instanceof ZodError) {
        return res.status(400).send({
          message: "Validation error",
          issues: error.format(),
        });
      }

      throw error;
    }
  }

  async deleteProduct(req: Request, res: Response) {
    const { id } = DeleteProductParamsSchema.parse(req.params);

    try {
      await this.deleteProductUseCase.execute({ productId: id });
      const uploadDir = path.resolve("uploads");
      const files = fs.readdirSync(uploadDir);
      const oldFile = files.find((file) => file.startsWith(id));
      if (oldFile) {
        const oldFilePath = path.resolve(uploadDir, oldFile);
        // Apaga o arquivo velho para não acumular lixo
        fs.unlinkSync(oldFilePath);
      }

      res.status(200).send({
        message: "Product deleted succesfully",
      });
    } catch (error) {
      if (error instanceof ResourceNotFound) {
        return res.status(404).send({
          error: error.message,
        });
      }
      throw error;
    }
  }

  async getAllProducts(req: Request, res: Response) {
    const { situation, title, page } = GetAllProductsQuerySchema.parse(
      req.query
    );
    const userId = req.user?.id;

    try {
      if (!userId) {
        return res.status(401).send({
          error: "Unauthorized",
        });
      }
      const { products } = await this.getAllProductUseCase.execute({
        page,
        userId,
        situation,
        title,
      });
      return res.status(200).send({
        products,
      });
    } catch (error) {
      throw error;
    }
  }
}
