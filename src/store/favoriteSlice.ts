import { StateCreator } from "zustand";
import { SelectRecipe } from "../types";
import { createRecipesSlice, RecipeSliceType } from "./recipeSlice";
import { createNotificationSlice, NotificationSliceType } from "./notificationSlice";

export type FavoriteSliceType = {
    favorite: SelectRecipe[],
    handleClickFavorite : (recipe: SelectRecipe) => void,
    favoriteExists: (id:SelectRecipe['idDrink']) => boolean,
    loadFromStorage: () => void
}

export const createFavoriteSlice: StateCreator<FavoriteSliceType & RecipeSliceType & NotificationSliceType, [], [],  FavoriteSliceType> = (set,get,api) => ({
    favorite:[],
    handleClickFavorite: (recipe) => {
        if(get().favoriteExists(recipe.idDrink)){
            set((state) => ({
                favorite: state.favorite.filter(favorite => favorite.idDrink !== recipe.idDrink)
            }))
            createNotificationSlice(set,get,api).showNotification({
                text:'Se eliminó de favoritos',
                error:false
            })
        }else{
            set((state) => ({
                favorite:[...state.favorite, recipe]
            }))
            createNotificationSlice(set,get,api).showNotification({
                text:'Se agregó a favorito',
                error:false
            })
        }
        createRecipesSlice(set,get, api).closeModal()
        localStorage.setItem('favoritos', JSON.stringify(get().favorite))
    },
    favoriteExists: (id) => {
        return get().favorite.some(favorite => favorite.idDrink === id)
    },
    loadFromStorage : () => {
        const storedFavorite = localStorage.getItem('favoritos')
        if(storedFavorite){
            set({
                favorite: JSON.parse(storedFavorite)
            })
        }
    }
})