import { Route, Routes } from 'react-router-dom';

import Home from './views/Home';
import Productos from './views/Productos';
import Nosotros from './views/Nosotros';
import Contacto from './views/Contacto';
import Login from './views/Login';
import Registro from './views/Registro';
import Carrito from './views/Carrito';
import Gestion from './views/Gestion';
import MisPedidos from './views/MisPedidos';
import Despachos from './views/Despachos';
import { AuthProvider } from './context/AuthContext';

import { CarritoProvider } from './context/CarritoContext';

import './App.css';

function App() {
  return (
    <AuthProvider><CarritoProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/gestion" element={<Gestion />} />
        <Route path="/mis-pedidos" element={<MisPedidos />} />
        <Route path="/despachos" element={<Despachos />} />
      </Routes>
    </CarritoProvider></AuthProvider>
  );
}

export default App;