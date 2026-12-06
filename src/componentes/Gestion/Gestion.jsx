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

    const manejarCambio = (evento) => {
        const {name, value} = evento.target;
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
        let componenteMontado = true;
        const fetchProductos = async () => {
            setLoadingProductos(true);
            setErrorProductos(null);
            try {
                const productosObtenidos = await readProductos();
                if (componenteMontado) {
                    setProductos(productosObtenidos);
                }
            } catch (error) {
                console.error("Error al cargar los productos:", error);
                if (componenteMontado) {
                    setErrorProductos("No se pudieron cargar los productos. Intentá nuevamente.");
                }
            } finally {
                if (componenteMontado) {
                    setLoadingProductos(false);
                }
            }
        };
        fetchProductos();
        return () => {
            componenteMontado = false;
        };
    }, []);


    const [productoAEliminar, setProductoAEliminar] = useState(null);

    const handleDeleteProducto = (productoId) => {
        setProductoAEliminar(productoId);
    };

    const confirmarEliminacion = async () => {
        const productoId = productoAEliminar;
        setProductoAEliminar(null);
        await eliminarProducto(productoId); // Actualizamos el estado local para reflejar el cambio en la UI inmediatamente.
        setProductos(productos.filter(producto => producto.id !== productoId));
        if (productoAEditar?.id === productoId) {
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
                const uploadResponse = await
                    fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                        method: 'POST',
                        body: formData,
                    });
                const uploadResult = await uploadResponse.json();
                if (uploadResult.success) {
                    urlImagen = uploadResult.data.url; // Obtenemos la nueva URL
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
                setProductos(productos.map(producto => producto.id === productoAEditar.id ? productoActualizado : producto));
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

    const handleEditProducto = (producto) => {
        setProductoAEditar(producto);
        setDatosForm({
            nombre: producto.nombre ?? "",
            categoria: producto.categoria ?? "",
            precio: producto.precio ?? 0,
            stock: producto.stock ?? 0,
            imagen: producto.imagen ?? ""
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
                    {productos.map((producto) => (
                        <li key={producto.id}>
                            {producto.nombre} - {formatearMonto(producto.precio)}
                            <button className="btn btn-primary ms-2" onClick={() => handleEditProducto(producto)}>
                                Editar ✏️
                            </button>
                            <button className="btn btn-primary ms-2" onClick={() => handleDeleteProducto(producto.id)}>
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