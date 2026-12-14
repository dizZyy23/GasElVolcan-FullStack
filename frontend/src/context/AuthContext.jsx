import { createContext, useContext, useState } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);
const leerUsuario = () => {
  try {
    const token = sessionStorage.getItem('gaselvolcan_token');
    const payload = token ? JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))) : null;
    if (!payload?.exp || payload.exp * 1000 <= Date.now()) {
      sessionStorage.removeItem('gaselvolcan_usuario');
      sessionStorage.removeItem('gaselvolcan_token');
      return null;
    }
    return JSON.parse(sessionStorage.getItem('gaselvolcan_usuario') || 'null');
  }
  catch { return null; }
};

function claimsDeToken(token) {
  try {
    const fragmento = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(fragmento));
  } catch { return {}; }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(leerUsuario);
  const iniciarSesion = async (email, password) => {
    const respuesta = await authApi.login(email, password);
    if (!respuesta?.token) throw new Error('El servidor no devolvió un token JWT.');
    const claims = claimsDeToken(respuesta.token);
    const actual = { email: claims.sub || email, rol: claims.role || 'USER' };
    sessionStorage.setItem('gaselvolcan_token', respuesta.token);
    sessionStorage.setItem('gaselvolcan_usuario', JSON.stringify(actual));
    setUsuario(actual);
    return actual;
  };
  const cerrarSesion = () => {
    sessionStorage.removeItem('gaselvolcan_token');
    sessionStorage.removeItem('gaselvolcan_usuario');
    setUsuario(null);
  };
  return <AuthContext.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
    {children}
  </AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
