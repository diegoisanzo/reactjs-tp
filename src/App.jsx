import {Route, Routes} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import './bootstrap.min.css';
import './App.css'
import {Cart} from "./componentes/Cart/Cart";
import {Gestion} from "./componentes/Gestion/Gestion";
import {GestionCupones} from "./componentes/GestionCupones/GestionCupones";
import {Inicio} from "./componentes/Inicio/Inicio";
import {ItemListContainer} from "./componentes/ItemListContainer/ItemListContainer";
import {Layout} from "./componentes/Layout/Layout";
import {NoEncontrado} from "./componentes/NoEncontrado/NoEncontrado";
import {Nosotros} from "./componentes/Nosotros/Nosotros";
import {ProductoDetalle} from "./componentes/Productos/ProductoDetalle/ProductoDetalle";
import {Productos} from "./componentes/Productos/Productos";
import {Login} from "./componentes/Login/Login.jsx";
import {Registro} from "./componentes/Registro/Registro.jsx";
import {ProtectedRoute} from "./componentes/ProtectedRoute/ProtectedRoute.jsx";

/* TODOS (sugerencias de Jorge):
- Mejorar el abm/crud viendo de usar column-span
 ( https://www-w3schools-com.translate.goog/cssref/css3_pr_column-span.php?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es&_x_tr_pto=tc )
- ver de usar display: flex
 */

export function App() {

  return (
      <div className="container">
          <ToastContainer
              position="top-right"
              autoClose={5000}
              theme="colored"
          />
          <Routes>{/*envuelve a las demás para mostrar Header y Footer siempre */}
              <Route element={<Layout/>}>
                  <Route path="/" element={<Inicio/>} />
                  <Route path="/productos" element={<ItemListContainer mensaje={"Todos los productos"}/>} />
                  <Route path="/destacados" element={<Productos mensaje={"Productos destacados"}/>} />
                  <Route path="/producto/:id" element={<ProductoDetalle />} />
                  <Route path="/carrito" element={<Cart />} />
                  <Route path="/nosotros" element={<Nosotros />} />

                  <Route path="/admin/productos" element={
                     <ProtectedRoute rolesPermitidos={['admin']}>
                          <Gestion />
                      </ProtectedRoute>
                  } />
                  <Route path="/admin/cupones" element={
                       <ProtectedRoute rolesPermitidos={['admin']}>
                          <GestionCupones />
                      </ProtectedRoute>
                  } />

                  <Route path="/login" element={<Login />} />
                  <Route path="/registro" element={<Registro />} />
                  <Route path="*" element={<NoEncontrado />} />
              </Route>
          </Routes>
      </div>
  );

}
