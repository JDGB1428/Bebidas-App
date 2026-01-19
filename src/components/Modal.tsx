import { Dialog, Transition } from '@headlessui/react';
import { Fragment} from 'react';
import { useAppStore } from '../store/useAppStore';
import { SelectRecipe } from '../types';

export default function Modal() {
    const modal = useAppStore(state => state.modal)
    const closeModal = useAppStore(state => state.closeModal)
    const select_recipe = useAppStore(state => state.selectRecipe)
    const handleClikFavorite = useAppStore(state => state.handleClickFavorite)
    const favoriteExists = useAppStore(state => state.favoriteExists)

    const elementRecipe = () =>{
        const ingredients: JSX.Element[] = [];
        for (let i = 0; i < 6; i++) {
            const ingredient = select_recipe[`strIngredient${i}` as keyof SelectRecipe];
            const measure = select_recipe[`strMeasure${i}` as keyof SelectRecipe];

            if(ingredient && measure){
                ingredients.push(
                    <li key={i} className='text-lg font-normal'>
                        {ingredient} - {measure}
                    </li>
                )
            }
            
        } 
        return ingredients
    }
    return (
        <>
            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" className="relative z-10" onClose={closeModal}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black bg-opacity-70" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex items-center justify-center min-h-full p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="relative px-4 pt-5 pb-4 overflow-hidden text-left transition-all transform bg-white rounded-lg shadow-xl sm:my-8 sm:w-full sm:max-w-2xl sm:p-6" >
                                    <Dialog.Title as="h3" className="my-5 text-4xl font-extrabold text-center text-gray-900">
                                        {select_recipe.strDrink}
                                        <img
                                            className='mx-auto w-96' 
                                            src={select_recipe.strDrinkThumb} 
                                            alt={`imagen de ${select_recipe.strDrinkThumb}`} />
                                    </Dialog.Title>
                                    <Dialog.Title as="h3" className="my-5 text-2xl font-extrabold text-gray-900">
                                        Ingredientes y Cantidades
                                    </Dialog.Title>
                                    {elementRecipe()}   
                                    <Dialog.Title as="h3" className="my-5 text-2xl font-extrabold text-gray-900">
                                        Instrucciones
                                    </Dialog.Title>
                                    <p className='text-lg'>{select_recipe.strInstructions}</p>
                                    <div className='flex justify-between gap-4 mt-5'>
                                        <button 
                                            className='w-full p-3 font-bold text-white uppercase bg-gray-600 rounded hover:bg-gray-500'
                                            onClick={closeModal}
                                            >Cerrar</button>
                                        <button 
                                            className='w-full p-3 font-bold text-white uppercase bg-orange-600 rounded hover:bg-orange-500'
                                            onClick={() => handleClikFavorite(select_recipe) }
                                            >{favoriteExists(select_recipe.idDrink) ? 'Eliminar de favoritos' : 'Agregar a favoritos'}</button>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}