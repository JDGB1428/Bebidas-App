import { useAppStore } from '../store/useAppStore'
import { Drink } from '../types'

type DrinkCardProps = {
    drink: Drink
}

export default function DrinkCard({drink} : DrinkCardProps) {

    const fetchSelectRecipe = useAppStore(state => state.fetchSelectRecipe )

    return (
        <div className='border shadow-lg'>
            <div className='overflow-hidden'>
                <img src={drink.strDrinkThumb} className='transition-transform hover:scale-125 hover:rotate-2' alt="Imagen de bebida"/>
            </div>
            <div className='p-5'>
                <h2 className='text-2xl font-black truncate'>{drink.strDrink}</h2>
                <button type='button'
                    className='w-full p-3 mt-5 text-lg font-bold text-white bg-orange-400 hover:bg-orange-500'
                    onClick={() => fetchSelectRecipe(drink.idDrink)}>
                        Ver recetas
                </button>
            </div>
        </div>
    )
}
