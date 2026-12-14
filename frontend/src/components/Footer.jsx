import React from 'react';

function Footer({ 
  redes = [], 
  enlaces = [], 
  copyright = "2026 Distribuidora de Gas El Volcán — Chillán, Región de Ñuble." 
}) {
  return (
    <footer className="bg-dark text-white text-center py-4 mt-auto">
      <div className="container">
        {/* Si tienes listas dentro del footer, el operador (array || []) evita que de error */}
        {enlaces && enlaces.length > 0 && (
          <ul className="list-inline mb-2">
            {(enlaces || []).map((enlace, index) => (
              <li key={enlace.id || index} className="list-inline-item mx-2">
                <a href={enlace.url || '#'} className="text-white text-decoration-none">
                  {enlace.nombre || enlace.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {redes && redes.length > 0 && (
          <div className="mb-2">
            {(redes || []).map((red, index) => (
              <a 
                key={red.id || index} 
                href={red.url || '#'} 
                className="text-white mx-2"
              >
                {red.nombre}
              </a>
            ))}
          </div>
        )}

        <p className="mb-0 small text-white-50">&copy; {copyright}</p>
      </div>
    </footer>
  );
}

export default Footer;