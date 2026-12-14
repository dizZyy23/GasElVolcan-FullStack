import gas5 from '../assets/gas/cilindro_5kg.png';
import gas11 from '../assets/gas/cilindro_11kg.png';
import gas15 from '../assets/gas/cilindro_15kg.png';
export const imagenesProductos = { 1: gas5, 2: gas11, 3: gas15 };
export const obtenerImagenProducto = ({id, imagen}) => imagen || imagenesProductos[id] || gas11;
export const listaDeProductos = [];
