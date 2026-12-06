import {useState} from 'react';
import {Link, Navigate, useNavigate} from 'react-router-dom';
import {toast} from 'react-toastify';
import {useAuth} from "../../context/useAuth";

export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const {user, login} = useAuth();

    if (user) {
        return <Navigate to="/" replace />;
    }

    const handleLogin = (event) => {
        event.preventDefault();
        login(email, password)
            .then((userCredential) => {
                const authenticatedUser = userCredential.user;
                console.log("Usuario logueado:", authenticatedUser);
                toast.success("¡Inicio de sesión exitoso!");
                navigate('/'); //
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.error("Error en el login:", errorCode, errorMessage);
                toast.error("Login Error: " + errorMessage);
            });
    };
    return (
        <div>
            <h2>Iniciar Sesión</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />
                <button type="submit" className="btn btn-primary">Ingresar</button>
            </form>
            <p>¿No tenés una cuenta? <Link to="/registro">Registrate aquí</Link></p>
        </div>
    );
}