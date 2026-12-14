package com.gaselvolcan.backend;

import com.gaselvolcan.backend.controller.AuthController;
import com.gaselvolcan.backend.controller.ClienteController;
import com.gaselvolcan.backend.controller.ProductoController;
import com.gaselvolcan.backend.controller.VentaController;
import org.junit.jupiter.api.Test;
import org.springframework.web.bind.annotation.RequestMapping;

import static org.junit.jupiter.api.Assertions.assertEquals;

class ApiV1RoutesTest {
    @Test
    void controladoresUsanVersionUno() {
        assertEquals("/api/v1/auth", path(AuthController.class));
        assertEquals("/api/v1/clientes", path(ClienteController.class));
        assertEquals("/api/v1/productos", path(ProductoController.class));
        assertEquals("/api/v1/ventas", path(VentaController.class));
    }

    private String path(Class<?> controller) {
        return controller.getAnnotation(RequestMapping.class).value()[0];
    }
}
