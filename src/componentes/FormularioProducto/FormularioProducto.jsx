export function FormularioProducto({ datosForm, manejarCambio, manejarEnvio, manejarCambioImagen, inputImagenRef, modoEdicion, loading }) {
    const formStyle = {
        display: 'flex',
        flexDirection: 'column',
        maxWidth: '24rem',
        margin: '3rem auto',
        padding: '1.5rem',
        border: '1px solid #ddd',
        borderRadius: '8px',
        gap: '16px'
    };

    const laImagenSeEstaCargando = loading === true;

    return (
        <form style={formStyle} onSubmit={manejarEnvio}>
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
                             style={{ width: '100px' }} />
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