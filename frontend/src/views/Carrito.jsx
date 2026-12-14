import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCarrito } from '../context/CarritoContext';
import { menuPrincipal } from '../data/itemsMenu';
import { useAuth } from '../context/AuthContext';
import { comprasApi } from '../services/api';

const Carrito = () => {
  const context = useCarrito();
  const { usuario } = useAuth();
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [direccion, setDireccion] = useState('');
  const [telefono, setTelefono] = useState('');

  const carrito = context?.carrito || [];
  const eliminarDelCarrito = context?.eliminarDelCarrito || (() => {});
  const cambiarCantidad = context?.cambiarCantidad || (() => {});
  const vaciarCarrito = context?.vaciarCarrito || (() => {});
  const totalPrecio = context?.totalPrecio || 0;

  const finalizarCompra = async () => {
    setError('');setExito('');
    if (!usuario) { setError('Debes iniciar sesión antes de hacer un pedido.');return; }
    if (direccion.trim().length < 8 || !/^\+?[0-9 ]{8,16}$/.test(telefono.trim())) {
      setError('Escribe una dirección completa y un teléfono válido.'); return;
    }
    setEnviando(true);
    try {
      const venta = await comprasApi.confirmar(carrito.map(item => ({
        productoId: Number(item.id), cantidad: Number(item.cantidad)
      })), direccion, telefono);
      vaciarCarrito();
      setExito(`Pedido #${venta.id} recibido. Puedes revisar su estado en Mis pedidos.`);
    } catch (e) { setError(e.message); }
    finally { setEnviando(false); }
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
            maxWidth: '1100px'
          }}
        >
          {error && <div role="alert" className="alert alert-danger">{error}</div>}
          {exito && <div role="status" className="alert alert-success">{exito}</div>}
          {carrito.length === 0 ? (
            <div className="text-center py-4">
              <h2 className="fw-bold mb-3" style={{ color: '#012F87' }}>
                Aún no agregas cilindros
              </h2>
              <p className="text-muted mb-4">
                Explora nuestro catálogo y añade tus cilindros de gas.
              </p>
              <Link 
                to="/productos" 
                className="btn fw-bold"
                style={{ 
                  backgroundColor: '#FCE300', 
                  color: '#2f3640', 
                  borderRadius: '8px', 
                  padding: '10px 25px',
                  border: 'none'
                }}
              >
                Ver cilindros
              </Link>
            </div>
          ) : (
            <div>
              <h2 className="text-center mb-4 fw-bold" style={{ color: '#012F87' }}>
                Mi pedido de gas
              </h2>

              <div className="table-responsive bg-white rounded p-3 shadow-sm mb-4">
                <table className="table align-middle table-hover m-0">
                  <thead className="table-light">
                    <tr>
                      <th>Producto</th>
                      <th>Precio</th>
                      <th className="text-center">Cantidad</th>
                      <th>Subtotal</th>
                      <th className="text-center">Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {carrito.map((item, index) => (
                      <tr key={item.id || item.titulo || index}>
                        <td className="fw-bold d-flex align-items-center gap-2">
                          {item.imagen && (
                            <img 
                              src={item.imagen} 
                              alt={item.titulo} 
                              style={{ width: '45px', height: '45px', objectFit: 'contain' }} 
                            />
                          )}
                          {item.titulo}
                        </td>
                        <td>${item.precio?.toLocaleString()}</td>
                        <td className="text-center">
                          <div className="btn-group btn-group-sm" role="group">
                            <button 
                              onClick={() => cambiarCantidad(item.id, -1)} 
                              className="btn btn-outline-secondary"
                            >
                              -
                            </button>
                            <span className="btn btn-light disabled px-3 fw-bold text-dark">
                              {item.cantidad}
                            </span>
                            <button 
                              onClick={() => cambiarCantidad(item.id, 1)} 
                              className="btn btn-outline-secondary"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="fw-bold text-success">
                          ${((item.precio || 0) * (item.cantidad || 1)).toLocaleString()}
                        </td>
                        <td className="text-center">
                          <button 
                            onClick={() => eliminarDelCarrito(item.id)} 
                            className="btn btn-danger btn-sm"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="d-flex justify-content-between align-items-center">
                <button 
                  onClick={() => vaciarCarrito()} 
                  className="btn btn-outline-danger fw-semibold"
                >
                  Vaciar Carrito
                </button>
                <div className="text-end">
                  <h4 className="fw-bold mb-3">
                    Total: <span style={{ color: '#012F87' }}>${totalPrecio.toLocaleString()}</span>
                  </h4>
                  <label className="d-block text-start mb-2">Dirección de entrega en Chillán o alrededores<input className="form-control" required value={direccion} onChange={e=>setDireccion(e.target.value)} placeholder="Calle, número, comuna y referencias" maxLength={250}/></label>
                  <label className="d-block text-start mb-3">Teléfono de contacto<input className="form-control" value={telefono} onChange={e=>setTelefono(e.target.value)} placeholder="+56912345678" maxLength={16}/></label>
                  {!usuario && <p className="text-muted small">Debes iniciar sesión para confirmar tu pedido.</p>}
                  <button
                    onClick={finalizarCompra}
                    disabled={enviando}
                    className="btn fw-bold text-white px-4 py-2"
                    style={{ backgroundColor: '#012F87', borderRadius: '8px', border: 'none' }}
                  >
                    {enviando ? 'Enviando pedido...' : 'Confirmar pedido'}
                  </button>
                </div>
              </div>
              <p className="small text-muted mt-3">El total y el stock se verifican en el servidor al confirmar. El pedido y sus cilindros se guardan en MySQL.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Carrito;