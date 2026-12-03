import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../../context/useAuth';
import {ConfirmModal} from '../ConfirmModal/ConfirmModal';

export function Registro() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [mostrarModalEmailEnUso, setMostrarModalEmailEnUso] = useState(false);
    const navigate = useNavigate();
    const {signup} = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
        setError(null); // Reseteamos cualquier error previo
        setLoading(true);
        try {
            // Intentamos crear el nuevo usuario en Firebase
            await signup(email, password);
            // Si la creación es exitosa, lo redirigimos al inicio
            // Firebase ya gestiona el estado de sesión automáticamente
            navigate('/');
        } catch (error) {
            // Aquí es donde manejamos el caso específico que nos interesa
            if (error.code === 'auth/email-already-in-use') {
                setMostrarModalEmailEnUso(true);
            } else {
                // Para cualquier otro error (contraseña débil, email inválido, etc.),
                // mostramos un mensaje genérico.
                setError('Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.');
                console.error("Error en el registro:", error.message);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Crear una nueva cuenta</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="registro-email">Correo Electrónico</label>
                    <input
                        id="registro-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="registro-password">Contraseña</label>
                    <input
                        id="registro-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Mínimo 6 caracteres"
                    />
                </div>
                {error && <p>{error}</p>}
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Registrando...' : 'Registrarse'}
                </button>
            </form>
            <ConfirmModal
                abierto={mostrarModalEmailEnUso}
                titulo="Correo ya registrado"
                mensaje="Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?"
                onConfirmar={() => {
                    setMostrarModalEmailEnUso(false);
                    navigate('/login');
                }}
                onCancelar={() => {
                    setMostrarModalEmailEnUso(false);
                    navigate('/');
                }}
            />
        </div>
    );
}