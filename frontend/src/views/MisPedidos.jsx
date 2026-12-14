import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { pedidosApi } from '../services/api';
export default function MisPedidos(){
  const {usuario}=useAuth(); const [pedidos,setPedidos]=useState([]);const [error,setError]=useState('');const [loading,setLoading]=useState(false);
  const cargar=async()=>{setLoading(true);setError('');try{setPedidos(await pedidosApi.mis())}catch(e){setError(e.message)}finally{setLoading(false)}};
  useEffect(()=>{
    if(!usuario)return;
    cargar();
    const intervalo=window.setInterval(()=>{pedidosApi.mis().then(setPedidos).catch(()=>{})},20000);
    return ()=>window.clearInterval(intervalo);
  },[usuario?.email]);
  return <div className="d-flex flex-column min-vh-100"><Header/><main className="container py-4 flex-fill"><div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"><div><h2 style={{color:'#012F87'}}>Mis pedidos</h2><p>Revisa aquí el estado de tus solicitudes de gas.</p></div><button className="btn btn-warning" onClick={cargar} disabled={loading||!usuario}>Actualizar estados</button></div>
  {!usuario&&<div className="alert alert-info">Debes <Link to="/login">iniciar sesión</Link> para consultar tus pedidos.</div>}
  {error&&<div role="alert" className="alert alert-danger">{error}</div>}
  {usuario&&!loading&&!pedidos.length&&<p>Aún no tienes pedidos registrados.</p>}
  {pedidos.map(p=><article className="card mb-3 shadow-sm" key={p.id}><div className="card-body"><div className="d-flex flex-wrap justify-content-between"><h3 className="h5">Pedido #{p.id}</h3><strong className="gas-pill">{p.estado}</strong></div><p className="mb-1"><b>Total:</b> ${Number(p.total).toLocaleString('es-CL')}</p><p className="mb-1"><b>Dirección:</b> {p.direccionEntrega||'No indicada (registro de ejemplo)'}</p><p className="mb-1"><b>Repartidor:</b> {p.repartidorEmail||'Aún no asignado'}</p><p className="mb-1"><b>Fecha:</b> {p.fecha?new Date(p.fecha).toLocaleString('es-CL'):'—'}</p><small className="text-muted">{p.pagoRegistrado?'Entrega confirmada; pago en efectivo registrado.':'Pago en efectivo pendiente de confirmar con la entrega.'}</small></div></article>)}
  </main><Footer/></div>;
}
