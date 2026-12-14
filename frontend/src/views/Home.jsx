import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CatalogoDesdeApi from '../components/CatalogoDesdeApi';
import camion from '../assets/gas/camion_reparto.jpg';
import { menuPrincipal } from '../data/itemsMenu';
import { listaDeProductos } from '../data/productos';
import '../App.css';
export const menuFooter = [{label:'Cilindros',to:'/productos'},{label:'Contacto',to:'/contacto'}];
export { menuPrincipal, listaDeProductos };
export default function Home(){return <div className="d-flex flex-column min-vh-100"><Header titulo="Distribuidora de Gas El Volcán" subtitulo="Gas a domicilio en Chillán"/><main className="container flex-fill py-3">
<section className="gas-hero"><div><span className="gas-pill">Desde 1998 · Chillán y alrededores</span><h2 className="mt-3">Energía confiable directo a tu hogar</h2><p>Solicita cilindros de gas licuado de 5, 11 y 15 kg. Ahora puedes realizar tu pedido por internet y revisar su estado sin tener que llamar.</p><Link className="btn" to="/productos">Pedir gas ahora</Link></div><img src={camion} alt="Camión de reparto de Gas El Volcán"/></section>
<section className="gas-info"><article><h3>🚚 Reparto a domicilio</h3><p>Servicio de despacho en Chillán y comunas aledañas.</p></article><article><h3>📦 Stock actualizado</h3><p>Consulta disponibilidad antes de hacer tu pedido.</p></article><article><h3>📋 Sigue tu pedido</h3><p>Revisa si está pendiente, asignado, en reparto o entregado.</p><Link to="/mis-pedidos">Ver mis pedidos</Link></article></section>
<h2 className="mb-3" style={{color:'#012F87'}}>Nuestros cilindros</h2><CatalogoDesdeApi/>
</main><Footer/></div>}
