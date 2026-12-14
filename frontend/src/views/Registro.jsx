import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { menuPrincipal } from '../data/itemsMenu';
import { authApi } from '../services/api';

const Registro = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmarPassword: ''
  });

  const [errores, setErrores] = useState({});
  const navigate = useNavigate();
  const [errorServidor, setErrorServidor] = useState('');
  const [guardando, setGuardando] = useState(false);

  const validarCampos = () => {
    const nuevosErrores = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre completo es obligatorio.';
    } else if (formData.nombre.trim().length < 3) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 3 caracteres.';
    }

    if (!formData.email.trim()) {
      nuevosErrores.email = 'El correo electrónico es obligatorio.';
    } else if (!emailRegex.test(formData.email)) {
      nuevosErrores.email = 'Ingresa un correo electrónico válido.';
    }

    if (!formData.password) {
      nuevosErrores.password = 'La contraseña es obligatoria.';
    } else if (formData.password.length < 8) {
      nuevosErrores.password = 'La contraseña debe tener al menos 8 caracteres.';
    }

    if (!formData.confirmarPassword) {
      nuevosErrores.confirmarPassword = 'Debes confirmar la contraseña.';
    } else if (formData.password !== formData.confirmarPassword) {
      nuevosErrores.confirmarPassword = 'Las contraseñas no coinciden.';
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

    setGuardando(true);
    setErrorServidor('');
    try {
      await authApi.registro(formData.nombre, formData.email, formData.password);
      navigate('/login', { state: { mensaje: 'Cuenta creada. Ya puedes iniciar sesión.' } });
    } catch (error) { setErrorServidor(error.message); }
    finally { setGuardando(false); }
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
            maxWidth: '550px'
          }}
        >
          <h2 className="text-center mb-4 fw-bold" style={{ color: '#ff6b81' }}>
            Registrar Usuario
          </h2>

          <form onSubmit={handleSubmit} noValidate>
            {errorServidor && <div role="alert" className="alert alert-danger">{errorServidor}</div>}
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Nombre Completo</label>
              <input
                type="text"
                name="nombre"
                className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                placeholder="Juan Pérez"
                value={formData.nombre}
                onChange={handleChange}
              />
              {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>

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

            <div className="mb-3">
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

            <div className="mb-4">
              <label className="form-label fw-semibold text-dark">Confirmar Contraseña</label>
              <input
                type="password"
                name="confirmarPassword"
                className={`form-control ${errores.confirmarPassword ? 'is-invalid' : ''}`}
                placeholder="••••••••"
                value={formData.confirmarPassword}
                onChange={handleChange}
              />
              {errores.confirmarPassword && (
                <div className="invalid-feedback">{errores.confirmarPassword}</div>
              )}
            </div>

            <button
              type="submit" disabled={guardando}
              className="btn w-100 fw-bold text-dark py-2 mb-3"
              style={{ backgroundColor: '#fbc531', borderRadius: '8px', border: 'none' }}
            >
              Crear Cuenta
            </button>

            <div className="text-center">
              <span className="text-muted small">¿Ya tienes cuenta? </span>
              <Link to="/login" className="fw-bold text-decoration-none" style={{ color: '#ff6b81' }}>
                Inicia sesión
              </Link>
            </div>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Registro;