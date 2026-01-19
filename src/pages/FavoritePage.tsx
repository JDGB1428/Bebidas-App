import { useMemo } from "react"
import DrinkCard from "../components/DrinkCard"
import { useAppStore } from "../store/useAppStore"


export default function FavoritePage() {
    const favorite = useAppStore(state => state.favorite)
    const hasFavorite = useMemo(() => favorite.length, [favorite])
    return (
        <>
            <h1 className="text-6xl font-extrabold">Favoritos</h1>
            {
                hasFavorite ? (
                    <div className="grid grid-cols-1 gap-10 my-10 md:grid-cols-2 2xl:grid-cols-3">
                        {
                            favorite.map(drink => (
                                <DrinkCard key={drink.idDrink} drink={drink} />
                            ))
                        }
                    </div>
                ) : (
                    <p className="my-10 text-2xl text-center">Aqui puedes ver tus bebidas favoritas</p>
                )
            }

        </>
    )
}
