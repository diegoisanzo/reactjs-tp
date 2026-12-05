import styles from './FormularioProducto.module.css';

export function FormularioProducto({ datosForm, manejarCambio, manejarEnvio, manejarCambioImagen, inputImagenRef, modoEdicion, loading }) {
    const laImagenSeEstaCargando = loading === true;

    return (
        <form className={styles.formulario} onSubmit={manejarEnvio}>
            <h3>{!modoEdicion ? 'Agregar Nuevo' : 'Editar'} Producto</h3>
            <div>
                <label>Nombre del Producto:</label>
                <input
                    type="text"
                    minLength={3}
                    placeholder="Ej: Teclado Mecánico"
                    name="nombre" // Atributo clave para identificar el input
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                    required
                />
            </div>
            <div>
                <label>Precio:</label>
                <input
                    type="number"
                    min="0.01"
                    step="any"
                    placeholder="Ej: 95"
                    name="precio" // Atributo clave
                    value={datosForm.precio}
                    onChange={manejarCambio}
                    required
                />
            </div>
            <div>
                <label>Stock:</label>
                <input type="number"
                       min="0"
                       max="999999"
                       step="1"
                       placeholder="Ej: 5"
                       name="stock"
                       value={datosForm.stock}
                       onChange={manejarCambio}/>
            </div>
            <div>
                <label>Imagen:</label>
                <input type="file"
                       ref={inputImagenRef}
                       placeholder="https://..."
                       name="file"
                       onChange={manejarCambioImagen}
                       />
                {modoEdicion &&
                    (datosForm.urlImagen || datosForm.imagen) && (
                    <div>
                        <p>Imagen actual:</p>
                        <img src={datosForm.urlImagen ? datosForm.urlImagen : datosForm.imagen} alt="Vista previa"
                             className={styles.vistaPrevia} />
                    </div>
                )}
            </div>
            <button type="submit" className="btn btn-primary" disabled={laImagenSeEstaCargando}>
                {   (laImagenSeEstaCargando) ?
                    <>La imagen se está cargando...por favor espere</> :
                    <>{modoEdicion ? 'Actualizar' : 'Guardar'} producto</>
                }
            </button>
        </form>
    );
}