import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Modal from "../components/Modal";
import { useEffect } from "react";
import { useAppStore } from "../store/useAppStore";
import Notification from "../components/Notification";


export default function Layouts() {
    const load_from_storage = useAppStore(state => state.loadFromStorage)
    useEffect(() =>{
        load_from_storage()
    },[])
    return (
        <>
            <Header/>
            <main className="container py-16 mx-auto">
                <Outlet/>
            </main>
            <Modal/>
            <Notification/>
        </>
    )
}
