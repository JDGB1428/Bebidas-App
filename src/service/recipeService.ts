import axios from "axios";
import { CategoriesApiResponseSchema, DrinksApiResponse, RecipeAPIResponseSchema, } from "../utils/recipes-schema";
import { Drink, Search } from "../types";


export async function getCategories() {
    const url = 'https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list';
    const {data} = await axios(url);
    const result = CategoriesApiResponseSchema.safeParse(data);

    if(result.success) return result.data
}

export async function search(filters:Search){
    const url = `https://www.thecocktaildb.com/api/json/v1/1/filter.php?i=${filters.ingredient}&c=${filters.category}`
    const{data} = await axios(url);
    const result = DrinksApiResponse.safeParse(data);

    if(result.success) return result.data
}

export async function SelectRecipeById(id:Drink['idDrink']){
    const url = `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`
    const {data} = await axios(url);
    const result = RecipeAPIResponseSchema.safeParse(data.drinks[0]);
    
    if(result.success) return result.data
}