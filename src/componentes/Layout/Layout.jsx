import {Outlet} from "react-router-dom";
import {Footer} from '../Footer/Footer';
import {Header} from '../Header/Header';

export function Layout() {
    return (
        <div className="container">
            <Header/>
                <main className="container">
                    {/* Aquí se renderizará el componente de la ruta activa */}
                    <Outlet/>
                </main>
            <Footer/>
        </div>
    );
}