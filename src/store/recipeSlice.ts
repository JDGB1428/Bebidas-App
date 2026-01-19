import { StateCreator } from "zustand"
import { getCategories, search, SelectRecipeById } from "../service/recipeService"
import type { Category, Drink, Drinks, Search, SelectRecipe } from "../types"
import { FavoriteSliceType } from "./favoriteSlice"

export type RecipeSliceType = {
    categories:Category
    drinks:Drinks
    modal:boolean
    selectRecipe: SelectRecipe
    fetchCategories: () => Promise<void>
    fetchSearchFilters: (searchFilter:Search) => Promise<void>
    fetchSelectRecipe: (id:Drink['idDrink']) => Promise<void>
    closeModal: () => void

}

export const createRecipesSlice: StateCreator<RecipeSliceType & FavoriteSliceType, [], [], RecipeSliceType> = (set) => ({
    categories:{
        drinks:[]
    },
    drinks:{
        drinks:[]
    },
    selectRecipe:{} as SelectRecipe,
    modal:false,
    fetchCategories : async () =>{
        const categories = await getCategories();
        set({
            categories
        })
    },
    fetchSearchFilters : async(filters) => {
        const drinks = await search(filters);
        set({
            drinks
        })
    },
    fetchSelectRecipe : async (id:Drink['idDrink']) =>{
        const selectRecipe = await SelectRecipeById(id);
        set({
            selectRecipe,
            modal:true
        })
    },
    closeModal : () =>{
        set({
            modal:false,
            selectRecipe: {} as SelectRecipe
        })
    }
})