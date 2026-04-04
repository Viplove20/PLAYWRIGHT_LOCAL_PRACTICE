import { z } from 'zod';

// Single product (GET by id, POST, PUT)
export const singleProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number().positive(),
  description: z.string(),
  category: z.string(),
  image: z.string()
});

// GET all products → array
export const getAllProductsSchema = z.array(singleProductSchema);


// Auth schema
export const authSchema = z.object({
  token: z.string()
});