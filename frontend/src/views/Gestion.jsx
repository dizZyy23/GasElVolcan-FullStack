import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { productosApi, clientesApi, ventasApi } from '../services/api';

const secciones = {
  productos: {
    api: productosApi,
    titulo: 'Productos',
    campos: [
      { name: 'titulo', label: 'Nombre', required: true },
      { name: 'descripcion', label: 'Descripción' },
      { name: 'precio', label: 'Precio ($)', type: 'number', required: true },
      { name: 'stock', label: 'Stock', type: 'number', required: true },
      { name: 'imagen', label: 'URL de la imagen' },
    ],
    valores: { titulo: '', descripcion: '', precio: 0, stock: 0, imagen: '' },
  },
  clientes: {
    api: clientesApi,
    titulo: 'Clientes',
    campos: [
      { name: 'nombre', label: 'Nombre', required: true },
      { name: 'email', label: 'Correo', type: 'email', required: true },
    ],
    valores: { nombre: '', email: '' },
  },
  ventas: {
    api: ventasApi,
    titulo: 'Pedidos',
    campos: [
      { name: 'clienteId', label: 'ID del cliente', type: 'number', required: true },
      { name: 'total', label: 'Total ($)', type: 'number', required: true },
      { name: 'estado', label: 'Estado', type: 'select', opciones: ['PENDIENTE', 'ASIGNADO', 'EN_REPARTO', 'ENTREGADO', 'CANCELADO'], required: true },
    ],
    valores: { clienteId: '', total: 0, estado: 'PENDIENTE' },
  },
};

export default function Gestion() {
  const { usuario } = useAuth();
  const [tipo, setTipo] = useState('productos');
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState(secciones.productos.valores);
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);
  const seccion = secciones[tipo];
  const tieneSesion = !!usuario;
  const permiso = usuario?.rol === 'ADMIN';

  useEffect(() => {
    let activo = true;
    if (!tieneSesion || usuario?.rol !== 'ADMIN') return;
    seccion.api.listar().then(datos => { if (activo) setLista(datos); })
      .catch(e => { if (activo) setError(e.message); });
    return () => { activo = false; };
  }, [tipo, tieneSesion, usuario?.rol]);

  const elegir = nuevo => {
    setTipo(nuevo);setLista([]);setError('');setMensaje('');
    setEditando(null);setForm({ ...secciones[nuevo].valores });
  };
  const recargar = async () => setLista(await seccion.api.listar());
  const editar = item => {
    setEditando(item.id);
    setForm(Object.fromEntries(seccion.campos.map(c => [c.name, item[c.name] ?? ''])));
    setError('');setMensaje('');
  };
  const guardar = async e => {
    e.preventDefault();setCargando(true);setError('');setMensaje('');
    try {
      const datos = Object.fromEntries(seccion.campos.map(c => [c.name, c.type === 'number' ? Number(form[c.name]) : form[c.name]]));
      if (tipo === 'productos') {
        const nombre = String(datos.titulo || '').trim();
        if (nombre.length < 3 || nombre.length > 100 || !/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(nombre) || !/^[\p{L}\p{N} .,'()/-]+$/u.test(nombre))
          throw new Error('Nombre inválido: escribe entre 3 y 100 caracteres, incluyendo letras.');
        if (!Number.isInteger(datos.precio) || datos.precio <= 0) throw new Error('El precio debe ser un entero positivo.');
        if (!Number.isInteger(datos.stock) || datos.stock < 0) throw new Error('El stock debe ser un entero igual o mayor que cero.');
      }
      if (editando === null) await seccion.api.crear(datos);
      else await seccion.api.actualizar(editando, datos);
      setMensaje(editando === null ? 'Registro guardado correctamente.' : 'Cambios guardados.');
      setEditando(null);setForm({ ...seccion.valores });await recargar();
    } catch(err) { setError(err.message); }
    finally { setCargando(false); }
  };
  const eliminar = async item => {
    if (!window.confirm(`¿Eliminar el registro #${item.id}?`)) return;
    setError('');setMensaje('');
    try { await seccion.api.eliminar(item.id);setMensaje('Registro eliminado.');await recargar(); }
    catch(err) { setError(err.message); }
  };

  return <div className="d-flex flex-column min-vh-100">
    <Header titulo="Gas El Volcán" subtitulo="Gas a domicilio en Chillán" />
    <main className="container py-4 flex-fill">
      <h2>Gestión de la distribuidora</h2>
      {!tieneSesion ? <div className="alert alert-warning">Debes <Link to="/login">iniciar sesión</Link> para entrar a esta sección.</div> : <>
        <p className="text-muted">Desde aquí puedes consultar, agregar, editar y eliminar registros.</p>
        <div className="d-flex gap-2 flex-wrap mb-4">
          {(usuario?.rol === 'ADMIN' ? Object.keys(secciones) : []).map(key => <button type="button" key={key} className={`btn ${key === tipo ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => elegir(key)}>{secciones[key].titulo}</button>)}
        </div>
        {error && <div role="alert" className="alert alert-danger">{error}</div>}
        {mensaje && <div role="status" className="alert alert-success">{mensaje}</div>}
        {!permiso && <div className="alert alert-info">Solo las cuentas ADMIN pueden administrar productos, clientes y ventas. Puedes pedir cilindros desde el catálogo.</div>}
        {permiso && <div className="card p-3 mb-4">
          <h3 className="h5">{editando ? `Editar ${tipo.slice(0,-1)} #${editando}` : `Agregar ${tipo.slice(0,-1)}`}</h3>
          <form onSubmit={guardar} className="row g-3">
            {seccion.campos.map(c => <div key={c.name} className="col-12 col-md-6">
              <label className="form-label" htmlFor={`campo-${c.name}`}>{c.label}</label>
              {c.type === 'select' ? <select id={`campo-${c.name}`} className="form-select" value={form[c.name]} onChange={e => setForm({ ...form, [c.name]: e.target.value })}>{c.opciones.map(o => <option key={o}>{o}</option>)}</select>
                : <input id={`campo-${c.name}`} className="form-control" type={c.type || 'text'} required={c.required} min={c.type === 'number' ? (c.name === 'precio' || c.name === 'total' || c.name === 'clienteId' ? 1 : 0) : undefined} step={c.type === 'number' ? 1 : undefined} maxLength={c.name === 'titulo' ? 100 : undefined} value={form[c.name] ?? ''} onChange={e => setForm({ ...form, [c.name]: e.target.value })} />}
            </div>)}
            <div className="col-12 d-flex gap-2">
              <button disabled={cargando} className="btn btn-success">{cargando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Agregar'}</button>
              {editando && <button type="button" className="btn btn-outline-secondary" onClick={() => { setEditando(null);setForm({ ...seccion.valores }); }}>Cancelar</button>}
            </div>
          </form>
        </div>}
        <div className="table-responsive"><table className="table table-striped align-middle">
          <thead><tr><th>ID</th>{seccion.campos.map(c => <th key={c.name}>{c.label}</th>)}<th>Acciones</th></tr></thead>
          <tbody>{lista.map(item => <tr key={item.id}><td>{item.id}</td>{seccion.campos.map(c => <td key={c.name}>{String(item[c.name] ?? '—')}</td>)}<td>
            {permiso && <div className="d-flex gap-2"><button className="btn btn-sm btn-outline-primary" onClick={() => editar(item)}>Editar</button><button className="btn btn-sm btn-outline-danger" onClick={() => eliminar(item)}>Eliminar</button></div>}
          </td></tr>)}</tbody>
        </table>{lista.length === 0 && <p>No hay registros para mostrar o todavía no se han cargado.</p>}</div>
        {tipo === 'ventas' && <p className="text-muted small">Los pedidos con dirección, repartidor y pago se gestionan desde la sección Despachos. Esta pestaña conserva el CRUD administrativo original para pruebas.</p>}
      </>}
    </main><Footer />
  </div>;
}
