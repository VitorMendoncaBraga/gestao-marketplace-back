import z from "zod";

export const CreateProductBodySchema = z.object({
  title: z.string(),
  price: z.coerce.number(),
  description: z.string(),
  situation: z.enum(["sold", "annunciated"]),
  categories: z.array(
    z.enum([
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
    ])
  ),
});
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export const ImageFileSchema = z.object({
  originalname: z.string(),
  mimetype: z.string().refine((type) => ACCEPTED_IMAGE_TYPES.includes(type), {
    message: "Only .jpg, .jpeg, .png and .webp formats are supported.",
  }),
  size: z.number().refine((size) => size <= MAX_FILE_SIZE, {
    message: "Max file size is 5MB.",
  }),
});

export const EditProductBodySchema = z.object({
  title: z.string().nonempty().nonoptional(),
  description: z.string().nonempty().nonoptional(),
  price: z.coerce.number(),
  situation: z.enum(["annunciated", "sold"]),
  categories: z.array(
    z.enum([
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
    ])
  ),
});

export const EditProductParamsSchema = z.object({
  id: z.string().nonempty().nonoptional(),
});

export const DeleteProductParamsSchema = z.object({
  id: z.string().nonempty().nonoptional(),
});

export const GetAllProductsQuerySchema = z.object({
  page: z.coerce.number().optional().default(1),
  title: z.string().optional(),
  situation: z.enum(["sold", "annunciated"]).optional(),
});