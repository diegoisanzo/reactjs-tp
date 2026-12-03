import {useEffect, useRef, useState} from 'react';
import {toast} from 'react-toastify';
import {ConfirmModal} from '../ConfirmModal/ConfirmModal';
import {
    readProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../../services/productoServices";
import { FormularioProducto } from "../FormularioProducto/FormularioProducto";
import {formatearMonto} from "../../utils/formatearMonto";

const ESTADO_INICIAL_FORM = {
    nombre: "",
    categoria: "",
    precio: 0,
    stock: 0,
    imagen: ""
};

export function Gestion() {
    const [productos, setProductos] = useState([]);
    const [loadingProductos, setLoadingProductos] = useState(true);
    const [errorProductos, setErrorProductos] = useState(null);

    const [datosForm, setDatosForm] = useState(ESTADO_INICIAL_FORM); //// by diego

    const manejarCambio = (e) => {
        const {name, value} = e.target;
        setDatosForm({
            ...datosForm,
            [name]: value
        });
    };

    // 1. Nuevo estado para el archivo de imagen
    const [imagenFile, setImagenFile] = useState(null);
    const inputImagenRef = useRef(null);

    // 2. Nueva función para manejar el cambio del input de tipo "file"
    const manejarCambioImagen = (evento) => {
        setImagenFile(evento.target.files[0]);
    };

    const [productoAEditar, setProductoAEditar] = useState(null);
    const cancelarEdicion = () => {
        setProductoAEditar(null);
        setDatosForm(ESTADO_INICIAL_FORM);
        setImagenFile(null);
        if (inputImagenRef.current) {
            inputImagenRef.current.value = "";
        }
    };

    useEffect(() => {
        let activo = true;
        const fetchProductos = async () => {
            setLoadingProductos(true);
            setErrorProductos(null);
            try {
                const datos = await readProductos();
                if (activo) {
                    setProductos(datos);
                }
            } catch (error) {
                console.error("Error al cargar los productos:", error);
                if (activo) {
                    setErrorProductos("No se pudieron cargar los productos. Intentá nuevamente.");
                }
            } finally {
                if (activo) {
                    setLoadingProductos(false);
                }
            }
        };
        fetchProductos();
        return () => {
            activo = false;
        };
    }, []);


    const [productoAEliminar, setProductoAEliminar] = useState(null);

    const handleDelete = (id) => {
        setProductoAEliminar(id);
    };

    const confirmarEliminacion = async () => {
        const id = productoAEliminar;
        setProductoAEliminar(null);
        await eliminarProducto(id); // Actualizamos el estado local para reflejar el cambio en la UI inmediatamente.
        setProductos(productos.filter(prod => prod.id !== id));
        if (productoAEditar?.id === id) {
            cancelarEdicion();
        }
        toast.info("Producto eliminado.");
    };

    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        const nombre = datosForm.nombre.trim();
        const precio = Number(datosForm.precio);
        const stock = Number(datosForm.stock);

        // TODO: más validaciones ?
        if (nombre.length < 3) {
            toast.warning("Por favor, ingrese un nombre de al menos 3 caracteres.");
            return;
        }
        if (Number.isNaN(precio) || precio <= 0) {
            toast.warning("Por favor, asegúrese de que el precio sea mayor a cero.");
            return;
        }


        let urlImagen = datosForm.imagen;
        // Validamos que el usuario haya seleccionado una imagen si el producto no tiene una
        if (!imagenFile && !urlImagen) {
            toast.warning("Por favor, selecciona una imagen para el producto.");
            return;
        }
        if (imagenFile) {
            // --- Lógica para subir la imagen a Imgbb ---
            const apiKey = import.meta.env.VITE_IMGBB_API_KEY;
            if (!apiKey) {
                console.error("Falta configurar VITE_IMGBB_API_KEY en el archivo .env.");
                toast.error("Falta configurar la API key de Imgbb.");
                return;
            }
            const formData = new FormData();
            formData.append('image', imagenFile);
            try {
                console.log("Subiendo imagen a Imgbb...");
                setLoadingImgBB(true);
                const response = await
                    fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                        method: 'POST',
                        body: formData,
                    });
                const data = await response.json();
                if (data.success) {
                    urlImagen = data.data.url; // Obtenemos la nueva URL
                } else {
                    throw new Error('La subida de la imagen falló.');
                }
            } catch (error) {
                console.error("Error en el proceso de envío:", error);
                toast.error("Hubo un error al subir la imagen. Por favor, intentá de nuevo.");
                return;
            } finally {
                setLoadingImgBB(false);
            }
        }

        const productoFinal = {
            ...datosForm,
            nombre,
            precio,
            stock: Number.isNaN(stock) ? 0 : stock,
            imagen: urlImagen
        };

        try {
            if (productoAEditar) {
                // update
                const productoActualizado = await actualizarProducto(productoAEditar.id, productoFinal);
                setProductos(productos.map(prod => prod.id === productoAEditar.id ? productoActualizado : prod));
                toast.success("Producto actualizado con éxito.");
            } else {
                // create
                const productoCreado = await crearProducto(productoFinal);
                setProductos([...productos, productoCreado]);
                toast.success("Producto guardado con éxito.");
            }
            cancelarEdicion();
        } catch (error) {
            const operacion = productoAEditar ? "edición" : "creación";
            toast.error(`Error al intentar persistir la ${operacion} del producto.`);
            console.error("Error:", error);
        }
    };



    const [loadingImgBB, setLoadingImgBB] = useState(false);

    const handleEdit = (prod) => {
        setProductoAEditar(prod);
        setDatosForm({
            nombre: prod.nombre ?? "",
            categoria: prod.categoria ?? "",
            precio: prod.precio ?? 0,
            stock: prod.stock ?? 0,
            imagen: prod.imagen ?? ""
        });
        setImagenFile(null);
        if (inputImagenRef.current) {
            inputImagenRef.current.value = "";
        }
    };


     //// by diego
    return (
        <div>
            <h2>Gestión de Productos</h2>
            <hr/>
            <FormularioProducto datosForm={datosForm}
                                manejarCambio={manejarCambio}
                                manejarEnvio={manejarEnvio}
                                manejarCambioImagen={manejarCambioImagen}
                                inputImagenRef={inputImagenRef}
                                modoEdicion={productoAEditar != null}
                                loading={loadingImgBB}
            />
            <button className="btn btn-primary" onClick={() => cancelarEdicion()}>
                Cancelar ❌️
            </button>
            <hr/>
            <h3>Lista de Productos</h3>
            {/* TODO: reemplazar con <ListadoProductos productos={productos}/> */}
            {loadingProductos && <p>Cargando productos...</p>}
            {!loadingProductos && errorProductos && <p>{errorProductos}</p>}
            {!loadingProductos && !errorProductos && (
                <ul>
                    {productos.map((prod) => (
                        <li key={prod.id}>
                            {prod.nombre} - {formatearMonto(prod.precio)}
                            <button className="btn btn-primary" onClick={() => handleEdit(prod)} style={{ marginLeft: '10px' }}>
                                Editar ✏️
                            </button>
                            <button className="btn btn-primary" onClick={() => handleDelete(prod.id)} style={{ marginLeft: '10px' }}>
                                Eliminar ❌️
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <ConfirmModal
                abierto={productoAEliminar != null}
                titulo="Eliminar producto"
                mensaje="¿Está seguro de que desea eliminar este producto?"
                onConfirmar={confirmarEliminacion}
                onCancelar={() => setProductoAEliminar(null)}
            />
        </div>
    );
}