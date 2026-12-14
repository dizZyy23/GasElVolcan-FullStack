import Header from '../components/Header';
import Footer from '../components/Footer';
import Seccion from '../components/Seccion';
import FormularioContacto from '../components/FormularioContacto';
import {menuFooter } from './Home';

import { menuPrincipal } from '../data/itemsMenu';

function Contacto() {
    return (
        <div>
            <Header titulo="Gas El Volcán" subtitulo="Gas a domicilio en Chillán" itemsMenu={menuPrincipal} />
            <main>
                <Seccion id="contacto" titulo="Contacto">
                    <p>Atendemos hogares y negocios de Chillán y comunas aledañas. Para pedir cilindros directamente, utiliza el catálogo. Si tienes consultas, escríbenos:</p>
                    <FormularioContacto />
                </Seccion>
            </main>
            <Footer titulo="© 2026 Gas El Volcán" subtitulo="Todos los derechos reservados." itemsMenu={menuFooter} />
        </div>
    );
}

export default Contacto;
