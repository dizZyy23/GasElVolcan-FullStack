import { useEffect, useState } from 'react';
import GaleriaProductos from './GaleriaProductos';
import { productosApi } from '../services/api';

export default function CatalogoDesdeApi() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let activo = true;
    productosApi.listar().then(datos => {
      if (activo) setProductos(datos);
    }).catch(err => { if (activo) setError(err.message); })
      .finally(() => { if (activo) setCargando(false); });
    return () => { activo = false; };
  }, []);
  if (cargando) return <p className="container">Cargando productos...</p>;
  if (error) return <div role="alert" className="alert alert-warning">{error}</div>;
  if (!productos.length) return <p>Aún no hay productos registrados en la base de datos.</p>;
  return <GaleriaProductos productos={productos} />;
}
