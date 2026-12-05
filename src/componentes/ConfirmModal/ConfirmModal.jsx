import { useEffect } from 'react';
import styles from './ConfirmModal.module.css';

export function ConfirmModal({
    abierto,
    titulo = 'Confirmar',
    mensaje,
    textoConfirmar = 'Confirmar',
    textoCancelar = 'Cancelar',
    onConfirmar,
    onCancelar,
}) {
    useEffect(() => {
        if (!abierto) return;
        const manejarTecla = (evento) => {
            if (evento.key === 'Escape') {
                onCancelar();
            }
        };
        window.addEventListener('keydown', manejarTecla);
        return () => window.removeEventListener('keydown', manejarTecla);
    }, [abierto, onCancelar]);

    if (!abierto) return null;

    return (
        <div
            className={`modal d-block ${styles.backdrop}`}
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{titulo}</h5>
                    </div>
                    <div className="modal-body">
                        <p className="mb-0">{mensaje}</p>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-primary" onClick={onCancelar}>
                            {textoCancelar}
                        </button>
                        <button type="button" className="btn btn-primary" onClick={onConfirmar}>
                            {textoConfirmar}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
