import React from 'react';
import Menu from './Menu';

function Header({ titulo = "Gas El Volcán", subtitulo = "Gas a domicilio en Chillán" }) {
  return (
    <header className="bg-white border-bottom py-3 mb-4">
      <div className="container d-flex flex-wrap gap-3 justify-content-between align-items-center">
        <div>
          <h1 className="h3 mb-0 fw-bold">{titulo}</h1>
          {subtitulo && <small className="text-muted">{subtitulo}</small>}
        </div>
        <Menu />
      </div>
    </header>
  );
}

export default Header;