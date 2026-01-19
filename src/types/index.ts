import {z} from 'zod';
import { CategoriesApiResponseSchema, DrinkApiResponse, DrinksApiResponse, RecipeAPIResponseSchema, SearchApiResponseSchema } from '../utils/recipes-schema';

export type Category = z.infer<typeof CategoriesApiResponseSchema>
export type Search = z.infer<typeof SearchApiResponseSchema>
export type Drinks = z.infer<typeof DrinksApiResponse>
export type Drink = z.infer<typeof DrinkApiResponse>
export type SelectRecipe = z.infer<typeof RecipeAPIResponseSchema>