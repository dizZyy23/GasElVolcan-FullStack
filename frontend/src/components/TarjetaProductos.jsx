
import React, { useState } from "react";
import { useCarrito } from "../context/CarritoContext";
import { obtenerImagenProducto } from "../data/productos";

function TarjetaProductos({
    id,
    imagen,
    titulo,
    descripcion,
    precio,
    stock
}) {
    const { agregarAlCarrito } = useCarrito() || {
        agregarAlCarrito: () => {}
    };

    const [meGusta, setMeGusta] = useState(false);
    const [errorImagen, setErrorImagen] = useState(false);

    // Busca la imagen correspondiente al ID del producto.
    const imagenProducto = obtenerImagenProducto({ id, imagen });

    // Imagen alternativa cuando no existe la del producto.
    const imagenAlternativa = obtenerImagenProducto({id:2});

    const imagenMostrar = errorImagen
        ? imagenAlternativa
        : imagenProducto || imagenAlternativa;

    const alternar = () => {
        setMeGusta(!meGusta);
    };

    const handleAgregarCarrito = () => {
        agregarAlCarrito({
            id,
            imagen: imagenMostrar,
            titulo,
            descripcion,
            precio: Number(precio) || 0
        });
    };

    return (
        <article className="producto-card">

            <div className="espacio-imagen">
                <img
                    src={imagenMostrar}
                    alt={titulo}
                    onError={() => setErrorImagen(true)}
                />
            </div>

            <h3>{titulo}</h3>

            <p>{descripcion}</p>

            <span className="precio">
                ${Number(precio || 0).toLocaleString("es-CL")}
            </span>

            <button
                onClick={alternar}
                style={{
                    backgroundColor: meGusta
                        ? "#ff4757"
                        : "#8996ab",
                    color: "#ffffff",
                    fontWeight: "bold",
                    border: "none",
                    borderRadius: "5px",
                    padding: "8px 15px",
                    marginTop: "15px",
                    cursor: "pointer",
                    transition:
                        "background-color 0.3s ease, transform 0.1s ease",
                    width: "80%"
                }}
            >
                {meGusta
                    ? "Guardado en favoritos"
                    : "Agregar en favoritos"}
            </button>

            <button
                onClick={handleAgregarCarrito}
                disabled={stock !== undefined && stock <= 0}
                style={{
                    backgroundColor:
                        stock !== undefined && stock <= 0
                            ? "#8996ab"
                            : "#2ed573",
                    color: "#ffffff",
                    fontWeight: "bold",
                    border: "none",
                    borderRadius: "5px",
                    padding: "8px 15px",
                    marginTop: "10px",
                    cursor:
                        stock !== undefined && stock <= 0
                            ? "not-allowed"
                            : "pointer",
                    transition:
                        "background-color 0.3s ease, transform 0.1s ease",
                    width: "80%"
                }}
            >
                {stock !== undefined && stock <= 0
                    ? "Sin stock"
                    : "Agregar al pedido 🛒"}
            </button>

        </article>
    );
}

export default TarjetaProductos;
