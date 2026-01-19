import { BrowserRouter, Route, Routes } from "react-router-dom";
import IndexPage from "../pages/IndexPage";
import FavoritePage from "../pages/FavoritePage";
import Layouts from "../layouts/Layouts";


export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layouts/>}>
                    <Route path='/' element={<IndexPage />} />
                    <Route path='/favoritos' element={<FavoritePage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
