import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import TarjetaProductos from "./TarjetaProductos";
import imgCandy from "../assets/img/candy.png"

describe('TarjetaProductos', () => {
    it('Debe cambiar el texto del botón a "Guardado en favoritos" al hacer click', () => {
        
        //1- Preparacion (ARRANGE)
        const productoMock = {
            imagen: imgCandy,
            nombre: 'Loop',
            descripcion: 'Gas licuado de 5 kg',
            precio: '600'

        }
        //2- Ejecucion (ACT)
        render(<TarjetaProductos {...productoMock}/>);

        //Buscamos el botón de la tarjeta
        const boton = screen.getByRole('button');

        //Simulamos el click
        fireEvent.click(boton);

        //3- Verificar resultado (ASSERT)
        expect(boton.textContent).equals('Guardado en favoritos');

    });
});

