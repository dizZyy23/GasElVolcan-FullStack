package com.gaselvolcan.backend.controller;

import com.gaselvolcan.backend.entity.*;
import com.gaselvolcan.backend.repository.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@Tag(name = "Compras", description = "Permite comprar con una cuenta iniciada sin acceder al CRUD administrativo.")
@SecurityRequirement(name = "bearerAuth")
@RestController
@RequestMapping("/api/v1/compras")
public class CompraController {
    public record Item(Long productoId, Integer cantidad) {}
    public record Compra(List<Item> items, String direccion, String telefono) {}
    private final ProductoRepository productos;
    private final ClienteRepository clientes;
    private final VentaRepository ventas;
    private final JdbcTemplate jdbc;

    public CompraController(ProductoRepository p, ClienteRepository c, VentaRepository v, JdbcTemplate jdbc) {
        this.productos=p; this.clientes=c; this.ventas=v; this.jdbc=jdbc;
    }

    @Operation(summary = "Confirmar compra", description = "Calcula el precio usando MySQL, descuenta el stock y guarda una venta con sus productos. El correo se obtiene del JWT.")
    @Transactional
    @PostMapping
    public ResponseEntity<Map<String,Object>> comprar(@AuthenticationPrincipal Jwt jwt, @RequestBody Compra compra) {
        if (jwt == null) throw new IllegalArgumentException("Inicia sesión para comprar.");
        if (compra == null || compra.items() == null || compra.items().isEmpty())
            throw new IllegalArgumentException("Agrega productos al carrito antes de comprar.");
        if (compra.direccion()==null || compra.direccion().trim().length()<8 || compra.direccion().length()>250)
            throw new IllegalArgumentException("Ingresa la dirección completa de entrega (mínimo 8 caracteres).");
        if (compra.telefono()==null || !compra.telefono().trim().matches("\\+?[0-9 ]{8,16}"))
            throw new IllegalArgumentException("Ingresa un teléfono de contacto válido.");
        if (compra.items().size() > 100) throw new IllegalArgumentException("El carrito tiene demasiadas líneas.");
        Map<Long,Integer> cantidades = new TreeMap<>();
        for (Item item : compra.items()) {
            if (item == null || item.productoId() == null || item.cantidad() == null || item.cantidad() < 1 || item.cantidad() > 100)
                throw new IllegalArgumentException("Cada producto debe tener un ID y una cantidad entre 1 y 100.");
            cantidades.merge(item.productoId(), item.cantidad(), Integer::sum);
        }
        // El orden fijo de los IDs evita bloqueos cruzados entre compras concurrentes.
        Map<Long,Producto> seleccionados = new LinkedHashMap<>();
        long total = 0;
        for (Map.Entry<Long,Integer> fila : cantidades.entrySet()) {
            Producto p = productos.buscarParaCompra(fila.getKey())
                .orElseThrow(() -> new IllegalArgumentException("No existe el producto " + fila.getKey()));
            if (p.getPrecio() == null || p.getPrecio() <= 0 || p.getStock() == null || p.getStock() < fila.getValue())
                throw new IllegalArgumentException("Stock insuficiente o precio inválido para " + p.getTitulo());
            total += (long)p.getPrecio() * fila.getValue();
            if (total > Integer.MAX_VALUE) throw new IllegalArgumentException("El total supera el límite permitido.");
            seleccionados.put(fila.getKey(), p);
        }
        String email = jwt.getSubject();
        if (email == null || email.isBlank()) throw new IllegalArgumentException("Token sin correo electrónico.");
        Cliente cliente = clientes.findFirstByEmailIgnoreCase(email).orElseGet(() -> {
            Cliente nuevo = new Cliente();
            nuevo.setNombre(email.split("@")[0]);
            nuevo.setEmail(email);
            return clientes.save(nuevo);
        });
        Venta venta = new Venta();
        venta.setClienteId(cliente.getId());
        venta.setTotal((int)total);
        venta.setEstado("PENDIENTE");
        venta.setDireccionEntrega(compra.direccion().trim());
        venta.setTelefonoContacto(compra.telefono().trim());
        venta.setMetodoPago("EFECTIVO");
        venta.setPagoRegistrado(false);
        venta = ventas.saveAndFlush(venta);
        for (Map.Entry<Long,Integer> fila : cantidades.entrySet()) {
            Producto p = seleccionados.get(fila.getKey());
            p.setStock(p.getStock() - fila.getValue());
            productos.save(p);
            jdbc.update("INSERT INTO detalles_venta (venta_id, producto_id, cantidad, precio_unitario) VALUES (?,?,?,?)",
                venta.getId(), p.getId(), fila.getValue(), p.getPrecio());
        }
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(Map.of("id",venta.getId(),"total",venta.getTotal(),"estado",venta.getEstado()));
    }
}
