import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoutes() {
  // Verificamos si existe el token de autenticación
  const isAuth = Boolean(localStorage.getItem('token'));

  // Si no está autenticado, lo mandamos al login; si sí está, lo dejamos pasar (<Outlet />)
  return isAuth ? <Outlet /> : <Navigate to="/" replace />;
}