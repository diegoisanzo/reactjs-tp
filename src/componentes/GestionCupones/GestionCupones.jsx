import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { ConfirmModal } from '../ConfirmModal/ConfirmModal';
import {
    readCupones,
    crearCupon,
    actualizarCupon,
    eliminarCupon,
} from '../../services/cuponServices';
import { FormularioCupon } from '../FormularioCupon/FormularioCupon';
import { formatearPorcentaje } from '../../utils/formatearPorcentaje';

const ESTADO_INICIAL_FORM = {
    codigo: '',
    porcentaje: '',
};

export function GestionCupones() {
    const [cupones, setCupones] = useState([]);
    const [datosForm, setDatosForm] = useState(ESTADO_INICIAL_FORM);
    const [cuponAEditar, setCuponAEditar] = useState(null);

    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setDatosForm((prevDatosForm) => ({
            ...prevDatosForm,
            [name]: value,
        }));
    };

    const cancelarEdicion = () => {
        setCuponAEditar(null);
        setDatosForm(ESTADO_INICIAL_FORM);
    };

    useEffect(() => {
        const fetchCupones = async () => {
            try {
                const cuponesObtenidos = await readCupones();
                setCupones(cuponesObtenidos);
            } catch (error) {
                console.error('Error al cargar cupones:', error);
            }
        };
        fetchCupones();
    }, []);

    const [cuponAEliminar, setCuponAEliminar] = useState(null);

    const handleDeleteCupon = (cuponId) => {
        setCuponAEliminar(cuponId);
    };

    const confirmarEliminacion = async () => {
        const cuponId = cuponAEliminar;
        setCuponAEliminar(null);

        try {
            await eliminarCupon(cuponId);
            setCupones((prevCupones) => prevCupones.filter((cupon) => cupon.id !== cuponId));
            if (cuponAEditar?.id === cuponId) {
                cancelarEdicion();
            }
            toast.info('Cupón eliminado.');
        } catch (error) {
            console.error('Error al eliminar cupón:', error);
        }
    };

    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        const codigo = datosForm.codigo.trim();
        const porcentaje = Number(datosForm.porcentaje);

        if (codigo.length < 3) {
            toast.warning('Por favor, ingrese un código de al menos 3 caracteres.');
            return;
        }
        if (Number.isNaN(porcentaje) || porcentaje < 1 || porcentaje > 99) {
            toast.warning('Por favor, ingrese un porcentaje de descuento entre 1 y 99.');
            return;
        }

        const cuponFinal = {
            codigo,
            porcentaje,
        };

        try {
            if (cuponAEditar) {
                const cuponActualizado = await actualizarCupon(cuponAEditar.id, cuponFinal);
                setCupones((prevCupones) =>
                    prevCupones.map((cupon) =>
                        cupon.id === cuponAEditar.id ? cuponActualizado : cupon
                    )
                );
                toast.success('Cupón actualizado con éxito.');
            } else {
                const cuponCreado = await crearCupon(cuponFinal);
                setCupones((prevCupones) => [...prevCupones, cuponCreado]);
                toast.success('Cupón guardado con éxito.');
            }
            cancelarEdicion();
        } catch (error) {
            console.error('Error al guardar cupón:', error);
            toast.error('Ocurrió un error al guardar el cupón. Intente nuevamente.');
        }
    };

    const handleEditCupon = (cupon) => {
        setCuponAEditar(cupon);
        setDatosForm({
            codigo: cupon.codigo ?? '',
            porcentaje: cupon.porcentaje ?? '',
        });
    };

    return (
        <div>
            <h2>Gestión de Cupones</h2>
            <hr />
            <FormularioCupon
                datosForm={datosForm}
                manejarCambio={manejarCambio}
                manejarEnvio={manejarEnvio}
                modoEdicion={cuponAEditar != null}
            />
            {cuponAEditar && (
                <button type="button" className="btn btn-primary" onClick={cancelarEdicion}>
                    Cancelar ❌️
                </button>
            )}
            <hr />
            <h3>Lista de Cupones</h3>
            <ul>
                {cupones.map((cupon) => (
                    <li key={cupon.id}>
                        "{cupon.codigo}" - {formatearPorcentaje(cupon.porcentaje)}
                        <button
                            type="button"
                            className="btn btn-primary ms-2"
                            onClick={() => handleEditCupon(cupon)}
                        >
                            Editar ✏️
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary ms-2"
                            onClick={() => handleDeleteCupon(cupon.id)}
                        >
                            Eliminar ❌️
                        </button>
                    </li>
                ))}
            </ul>
            <ConfirmModal
                abierto={cuponAEliminar != null}
                titulo="Eliminar cupón"
                mensaje="¿Está seguro de que desea eliminar este cupón?"
                onConfirmar={confirmarEliminacion}
                onCancelar={() => setCuponAEliminar(null)}
            />
        </div>
    );
}
