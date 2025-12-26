import { InMemoryProductRepository } from "@/repositories/in-memory/in-memory-product-repository.js";
import { CreateProductUseCase } from "@/use-cases/create-product.js";
import { Router } from "express";
import { ProductController } from "../controllers/product.controller.js";
import { verifyJwt } from "@/middleware/verify-jwt.js";
import { EditProductUseCase } from "@/use-cases/edit-product.js";
import { DeleteProductUseCase } from "@/use-cases/delete-product.js";
import { GetAllProductsUseCase } from "@/use-cases/get-all-products.js";
import { DrizzleProductRepository } from "@/repositories/drizzle/product-repository.ts";
import { upload } from "@/middleware/upload.ts";

const productRepository = new DrizzleProductRepository()
const createProductUseCase = new CreateProductUseCase(productRepository)
const editProductUseCase = new EditProductUseCase(productRepository)
const deleteProductUseCase = new DeleteProductUseCase(productRepository)
const getAllProductsUseCase = new GetAllProductsUseCase(productRepository)
const productController = new ProductController(createProductUseCase, editProductUseCase, deleteProductUseCase, getAllProductsUseCase)


export function productRoutes(){
    const router = Router()
    router.post('/', verifyJwt, upload.single('image') ,  (req, res) => productController.createProduct(req, res))
    router.put('/:id', verifyJwt, upload.single('image') ,  (req, res) => productController.editProduct(req,res))
    router.delete('/:id', verifyJwt, (req, res) => productController.deleteProduct(req, res))
    router.get('/', verifyJwt, (req, res) => productController.getAllProducts(req, res))
    return router
}