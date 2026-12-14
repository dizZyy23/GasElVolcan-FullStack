import React from 'react';
import { Link } from 'react-router-dom';
import { menuPrincipal } from '../data/itemsMenu';
import { useCarrito } from '../context/CarritoContext';
import { useAuth } from '../context/AuthContext';

const Menu = () => {
  const { totalItems } = useCarrito();
  const { usuario, cerrarSesion } = useAuth();

  return (
    <nav>
      <ul className="nav align-items-center gap-3">
        {menuPrincipal.filter(item => !usuario || !['/login', '/registro'].includes(item.to)).map((item, index) => (
          <li key={item.to || index} className="nav-item">
            <Link to={item.to} className="nav-link text-secondary fw-semibold position-relative">
              {item.label}
              {item.to === '/carrito' && totalItems > 0 && (
                <span className="badge bg-danger rounded-pill ms-1">
                  {totalItems}
                </span>
              )}
            </Link>
          </li>
        ))}
        {usuario && <>
          {usuario.rol === 'USER' && <li className="nav-item"><Link to="/mis-pedidos" className="nav-link">Mis pedidos</Link></li>}
          {['ADMIN','OPERADORA','REPARTIDOR'].includes(usuario.rol) && <li className="nav-item"><Link to="/despachos" className="nav-link">Despachos</Link></li>}
          {usuario.rol === 'ADMIN' && <li className="nav-item"><Link to="/gestion" className="nav-link text-secondary fw-semibold">Gestión</Link></li>}
          <li className="nav-item"><span className="small text-muted">{usuario.email}</span></li>
          <li className="nav-item"><button type="button" onClick={cerrarSesion} className="btn btn-sm btn-outline-danger">Salir</button></li>
        </>}
      </ul>
    </nav>
  );
};

export default Menu;