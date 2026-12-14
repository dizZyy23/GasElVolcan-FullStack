import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import FormularioContacto from "./FormularioContacto";

describe ('FormularioConacto', () => {
    it('Debe permitir al usuario escribir un texto en el campo "Nombre"', () => {

        render(<FormularioContacto/>);

        const inputNombre = screen.getByLabelText(/Nombre:/i);

        fireEvent.change(inputNombre, {target: {value: 'Julio'}});

        expect(inputNombre.value).toBe('Julio');

    });
});