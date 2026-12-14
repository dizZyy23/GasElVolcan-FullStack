import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import TarjetaProductos from "./TarjetaProductos";
import imagen from '../assets/gas/cilindro_5kg.png';

describe('TarjetaProductos', () => {
    it('Debe cambiar el texto del botón a "Guardado en favoritos" al hacer click', () => {
        
        //1- Preparacion (ARRANGE)
        const productoMock = {
            imagen: imagen,
            nombre: 'Cilindro de Gas 5 kg',
            descripcion: 'Gas licuado de 5 kg',
            precio: 15000
        };
        //2- Ejecucion (ACT)
        render(<TarjetaProductos {...productoMock}/>);

        //Buscamos el botón de la tarjeta
        const boton = screen.getByRole('button', {
  name: /favoritos/i
});

        //Simulamos el click
        fireEvent.click(boton);

        //3- Verificar resultado (ASSERT)
        expect(boton.textContent).equals('Guardado en favoritos');

    });
});

