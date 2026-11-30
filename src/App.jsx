import {Route, Routes} from "react-router-dom";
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

// TODOS:
/* CLASE 11
Completar el CRUD - Edición y Validación
Requerimientos funcionales:
1. Habilitar modo edición:
○ El usuario debe poder iniciar la edición de un producto existente directamente
desde la lista de productos.
○ Al entrar en modo edición, el formulario debe cargarse automáticamente
con los datos (nombre, precio, etc.) del producto seleccionado.
2. Interfaz de usuario adaptativa:
○ El formulario debe indicar visualmente si se está creando un nuevo
producto o editando uno existente. Esto incluye cambiar, como mínimo, el
título del formulario y el texto del botón de envío (ej: "Agregar Producto" vs.
"Actualizar Producto").
3. Lógica de actualización:
○ Al enviar el formulario en modo edición, los datos del producto
correspondiente en la base de datos de Firestore deben ser actualizados
con la nueva información ingresada. La acción de creación no debe
ejecutarse en este caso.
4. Validación de datos:
○ El sistema no debe permitir la creación o actualización de un producto si no
se cumplen las siguientes condiciones:
■ El campo nombre no puede estar vacío.
■ El campo precio debe ser un valor numérico y mayor que cero.
○ Si la validación falla, se debe notificar al usuario mediante una alerta (alert) y
prevenir el envío de datos a Firebase.
Requerimientos Técnicos:
1. Manejo de estado para edición:
○ Se debe utilizar un estado (ej: productoAEditar) inicializado en null para
almacenar el objeto del producto que se está editando.
○ Cada producto en la lista debe tener un botón "Editar" que, al ser presionado,
actualice este estado con los datos del producto correspondiente.
2. Sincronización de formulario y estado:
○ Implementar un useEffect que observe los cambios en el estado
productoAEditar. Cuando este estado contenga un producto, sus datos
deberán ser asignados a los estados que controlan los campos del
formulario.
3. Lógica condicional en onSubmit:
○ La función que maneja el envío del formulario debe verificar el estado
productoAEditar.
■ Si es null, debe ejecutar la lógica de creación con addDoc.■ Si contiene un producto, debe ejecutar la lógica de actualización con
updateDoc, utilizando el ID del producto para modificar el documento
correcto.
 */

/* TODOS (sugerencias de Jorge):
- Mejorar el abm/crud viendo de usar column-span
 ( https://www-w3schools-com.translate.goog/cssref/css3_pr_column-span.php?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es&_x_tr_pto=tc )
- ver de usar display: flex
 */

export function App() {

  return (
      <div className="container">
          <Routes>{/*envuelve a las demás para mostrar Header y Footer siempre */}
              <Route element={<Layout/>}>
                  <Route path="/" element={<Inicio/>} />
                  <Route path="/productos" element={<ItemListContainer mensaje={"Todos los productos"}/>} />
                  <Route path="/destacados" element={<Productos mensaje={"Productos destacados"}/>} />
                  <Route path="/producto/:id" element={<ProductoDetalle />} />
                  <Route path="/carrito" element={<Cart />} />
                  <Route path="/nosotros" element={<Nosotros />} />

                  <Route path="/admin/productos" element={<Gestion />} />
                  <Route path="/admin/cupones" element={<GestionCupones />} />

                  <Route path="*" element={<NoEncontrado />} />
              </Route>
          </Routes>
      </div>
  );

}
