import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";

export default function Header() {
    const[searchFilters, setSearchFilters] = useState({
        ingredient:'',
        category:''
    })

    const {pathname} = useLocation();

    const isHome = useMemo(()=>  pathname === '/' ,[pathname])

    const fetchCatgories = useAppStore(state => state.fetchCategories)
    const categories = useAppStore(state => state.categories)
    const fetchSearchFilters = useAppStore(state => state.fetchSearchFilters)
    const showNotification = useAppStore(state => state.showNotification)

    useEffect(() => {
        fetchCatgories();
    },[])

    const handleChange = (e:ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) =>{
        setSearchFilters({
            ...searchFilters,
            [e.target.name] : e.target.value
        })
    }

    const handleSubmit = (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(Object.values(searchFilters).includes('')){
            showNotification({
                text:'Todos los campos son obligatorios', 
                error: true
            })
            return
        }

        fetchSearchFilters(searchFilters);
    }
    
    return (
        <header className={isHome ? 'bg-header bg-cover bg-center' : 'bg-slate-800'}>
            <div className="container px-5 py-16 mx-auto">
                <div className="flex items-center justify-between">
                    <div>
                        <img className="w-32" src="/logo.svg" alt="Logotipo" />
                    </div>
                    <nav className="flex gap-4">
                        <NavLink 
                            to='/' 
                            className={({isActive})=> 
                                isActive ? 'text-orange-500 uppercase font-bold transition-all' : 'text-white font-bold uppercase transition-all'}>Inicio</NavLink>
                        <NavLink 
                            to='/favoritos' 
                            className={({isActive})=>
                            isActive ? 'text-orange-500 uppercase font-bold transition-all' : 'font-bold uppercase text-white transition-all'}>Favoritos</NavLink>
                    </nav>
                </div>
                {
                    isHome && (
                        <form onSubmit={handleSubmit} className="p-10 my-32 space-y-6 bg-orange-400 rounded-lg shadow md:w-1/2 2xl:w-1/3">
                            <div className="space-y-4">
                                <label htmlFor="ingredient" className="block text-lg font-extrabold text-white uppercase">Nombre o ingrediente</label>
                                <input 
                                    type="text"
                                    id="ingredient"
                                    name="ingredient" 
                                    className="w-full p-3 rounded-lg focus:outline-none"
                                    placeholder="Nombre o ingrediente. Ej. Vodka, Tequila, Café"
                                    onChange={handleChange}
                                    value={searchFilters.ingredient} />
                            </div>
                            <div className="space-y-4">
                                <label htmlFor="category" className="block text-lg font-extrabold text-white uppercase">Categoria</label>
                                <select 
                                    id="category"
                                    name="category" 
                                    className="w-full p-3 rounded-lg cursor-pointer focus:outline-none"
                                    value={searchFilters.category}
                                    onChange={handleChange}
                                    >
                                        {categories.drinks.map(categories => (
                                            <option value={categories.strCategory} key={categories.strCategory}>{categories.strCategory}</option>
                                        ))}
                                    </select>
                            </div>
                            <input 
                                type="submit" 
                                value='Buscar receta' 
                                className="w-full p-2 font-extrabold text-white uppercase bg-orange-800 rounded-lg cursor-pointer hover:bg-orange-900"/>
                        </form>
                    )
                }
            </div>
        </header>
    )
}
