import { useState, useEffect } from 'react';
import { readEquipo } from '../../services/equipoServices';
import styles from './Nosotros.module.css';

export function Nosotros() {
    const [integrantes, setIntegrantes] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const obtenerEquipo = async () => {
            try {
                const equipoObtenido = await readEquipo();
                setIntegrantes(equipoObtenido);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        obtenerEquipo();
    }, []);
    if (loading) {
        return <p className="lead">Cargando equipo...</p>;
    }
    if (error) {
        return <p className="lead">Error: {error}</p>;
    }
    return (
        <div className="container">
            <h1 className="h1">Nosotros</h1>
            <ul className={styles.nosotros}>
                {integrantes.map((integrante) => (
                    <div key={integrante.id} className={styles.integrante}>
                        <h2 className="h2">{integrante.nombre}</h2>
                        <img className="img-fluid" src={integrante.foto} alt={integrante.nombre} width="150" />
                        <p className="lead">Puesto: {integrante.puesto}</p>
                        <p className="lead">Email: {integrante.email}</p>
                    </div>
                ))}
            </ul>
        </div>
    );
}