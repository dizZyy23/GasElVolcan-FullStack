import TarjetaProductos from "./TarjetaProductos";

function GaleriaProductos({ productos }) {
    return (
        <div className="galeria grid-productos">
            {productos.map((producto, index) => (
                <TarjetaProductos 
                    key={producto.id ?? index}
                    id={producto.id}
                    stock={producto.stock}
                    imagen={producto.imagen}
                    titulo={producto.titulo}
                    descripcion={producto.descripcion}
                    precio={producto.precio}
                />
            ))}
        </div>
    );
}

export default GaleriaProductos;