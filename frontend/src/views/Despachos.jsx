import { useEffect, useState } from 'react';
import Header from '../components/Header';import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';import { pedidosApi } from '../services/api';
const correos=['repartidor1@gaselvolcan.test','repartidor2@gaselvolcan.test','repartidor3@gaselvolcan.test'];
export default function Despachos(){
  const {usuario}=useAuth(); const rol=usuario?.rol;const puedeAsignar=['ADMIN','OPERADORA'].includes(rol);const permitido=['ADMIN','OPERADORA','REPARTIDOR'].includes(rol);
  const [pedidos,setPedidos]=useState([]);const [error,setError]=useState('');const [mensaje,setMensaje]=useState('');const [busy,setBusy]=useState(false);
  const cargar=async()=>{if(!permitido)return;setBusy(true);setError('');try{setPedidos(await pedidosApi.operacion())}catch(e){setError(e.message)}finally{setBusy(false)}};
  useEffect(()=>{
    if(!permitido)return;
    cargar();
    const intervalo=window.setInterval(()=>{pedidosApi.operacion().then(setPedidos).catch(()=>{})},20000);
    return ()=>window.clearInterval(intervalo);
  },[usuario?.email]);
  const enviar=async(accion)=>{setBusy(true);setError('');setMensaje('');try{await accion();setMensaje('Cambio guardado.');setPedidos(await pedidosApi.operacion())}catch(e){setError(e.message)}finally{setBusy(false)}};
  return <div className="d-flex flex-column min-vh-100"><Header/><main className="container py-4 flex-fill"><div className="d-flex justify-content-between flex-wrap align-items-center"><div><h2 style={{color:'#012F87'}}>Control de despachos</h2><p>{rol==='REPARTIDOR'?'Pedidos asignados a tu cuenta':'Organiza los pedidos, asigna repartidores y revisa los pagos.'}</p></div><button className="btn btn-warning" onClick={cargar} disabled={busy}>Actualizar</button></div>
  {!permitido&&<p className="alert alert-warning">Esta sección está reservada al personal autorizado.</p>}
  {error&&<p className="alert alert-danger" role="alert">{error}</p>}{mensaje&&<p className="alert alert-success">{mensaje}</p>}
  {permitido&&!pedidos.length&&!busy&&<p>No hay pedidos disponibles.</p>}
  {pedidos.map(p=><article className="card shadow-sm mb-3" key={p.id}><div className="card-body"><div className="d-flex justify-content-between gap-2"><h3 className="h5">Pedido #{p.id} — ${Number(p.total).toLocaleString('es-CL')}</h3><span className="gas-pill">{p.estado}</span></div><p className="mb-1"><b>Entrega:</b> {p.direccionEntrega||'No registrada'}</p><p className="mb-1"><b>Contacto:</b> {p.telefonoContacto||'—'}</p><p className="mb-1"><b>Fecha:</b> {p.fecha?new Date(p.fecha).toLocaleString('es-CL'):'—'}</p><p className="mb-2"><b>Pago:</b> {p.pagoRegistrado?'Registrado (efectivo)':'Pendiente (efectivo)'}</p>
  <div className="d-flex flex-wrap gap-2 align-items-center">{puedeAsignar&&p.estado!=='ENTREGADO'&&p.estado!=='CANCELADO'&&<label className="d-flex align-items-center gap-2">Repartidor <select className="form-select form-select-sm" value={p.repartidorEmail||''} disabled={busy} onChange={e=>e.target.value&&enviar(()=>pedidosApi.asignar(p.id,e.target.value))}><option value="">Sin asignar</option>{correos.map(email=><option value={email} key={email}>{email.split('@')[0]}</option>)}</select></label>}
   {p.estado!=='ENTREGADO'&&p.estado!=='CANCELADO'&&<><button className="btn btn-sm btn-outline-primary" disabled={busy||!p.repartidorEmail} onClick={()=>enviar(()=>pedidosApi.actualizarEstado(p.id,'EN_REPARTO'))}>Iniciar reparto</button><button className="btn btn-sm btn-primary" disabled={busy||!p.repartidorEmail} onClick={()=>enviar(()=>pedidosApi.actualizarEstado(p.id,'ENTREGADO'))}>Confirmar entrega y pago</button>{puedeAsignar&&<button className="btn btn-sm btn-outline-danger" disabled={busy} onClick={()=>enviar(()=>pedidosApi.actualizarEstado(p.id,'CANCELADO'))}>Cancelar</button>}</>}
  </div></div></article>)}
  <p className="text-muted small">Para conexiones inestables, verifica el resultado con «Actualizar» antes de repetir una acción. No se admite trabajo completamente sin conexión.</p>
  </main><Footer/></div>;
}
