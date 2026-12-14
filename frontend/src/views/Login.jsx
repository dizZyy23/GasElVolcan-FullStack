import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { menuPrincipal } from '../data/itemsMenu';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errores, setErrores] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const { iniciarSesion } = useAuth();
  const [cargando, setCargando] = useState(false);
  const [errorServidor, setErrorServidor] = useState('');

  const validarCampos = () => {
    const nuevosErrores = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      nuevosErrores.email = 'El correo electrónico es obligatorio.';
    } else if (!emailRegex.test(formData.email)) {
      nuevosErrores.email = 'Ingresa un correo electrónico válido (ej. usuario@dominio.com).';
    }

    if (!formData.password) {
      nuevosErrores.password = 'La contraseña es obligatoria.';
    } else if (formData.password.length < 6) {
      nuevosErrores.password = 'La contraseña debe tener al menos 6 caracteres.';
    }

    return nuevosErrores;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (errores[name]) {
      setErrores({ ...errores, [name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fallos = validarCampos();

    if (Object.keys(fallos).length > 0) {
      setErrores(fallos);
      return;
    }

    setCargando(true);
    setErrorServidor('');
    try {
      await iniciarSesion(formData.email, formData.password);
      navigate('/');
    } catch (error) { setErrorServidor(error.message); }
    finally { setCargando(false); }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header 
        titulo="Gas El Volcán" 
        subtitulo="Gas a domicilio en Chillán" 
        itemsMenu={menuPrincipal} 
      />
      
      <main className="container my-auto flex-fill py-5">
        <section 
          style={{ 
            backgroundColor: '#dbe2ef', 
            padding: '2.5rem', 
            borderRadius: '15px', 
            boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
            margin: '0 auto',
            maxWidth: '500px'
          }}
        >
          <h2 className="text-center mb-4 fw-bold" style={{ color: '#ff6b81' }}>
            Iniciar Sesión
          </h2>

          <form onSubmit={handleSubmit} noValidate>
            {location.state?.mensaje && <div className="alert alert-success">{location.state.mensaje}</div>}
            {errorServidor && <div role="alert" className="alert alert-danger">{errorServidor}</div>}
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Correo Electrónico</label>
              <input
                type="email"
                name="email"
                className={`form-control ${errores.email ? 'is-invalid' : ''}`}
                placeholder="ejemplo@correo.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errores.email && <div className="invalid-feedback">{errores.email}</div>}
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-dark">Contraseña</label>
              <input
                type="password"
                name="password"
                className={`form-control ${errores.password ? 'is-invalid' : ''}`}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
              {errores.password && <div className="invalid-feedback">{errores.password}</div>}
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="btn w-100 fw-bold text-white py-2 mb-3"
              style={{ backgroundColor: '#2ed573', borderRadius: '8px', border: 'none' }}
            >
              {cargando ? 'Ingresando...' : 'Ingresar'}
            </button>

            <div className="text-center">
              <span className="text-muted small">¿No tienes una cuenta? </span>
              <Link to="/registro" className="fw-bold text-decoration-none" style={{ color: '#ff6b81' }}>
                Regístrate aquí
              </Link>
            </div>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Login;