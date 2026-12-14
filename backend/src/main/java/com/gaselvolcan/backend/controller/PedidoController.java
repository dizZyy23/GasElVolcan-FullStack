package com.gaselvolcan.backend.controller;

import com.gaselvolcan.backend.entity.Cliente;
import com.gaselvolcan.backend.entity.Venta;
import com.gaselvolcan.backend.repository.ClienteRepository;
import com.gaselvolcan.backend.repository.ProductoRepository;
import org.springframework.jdbc.core.JdbcTemplate;
import com.gaselvolcan.backend.repository.UsuarioRepository;
import com.gaselvolcan.backend.repository.VentaRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Tag(name="Pedidos de gas", description="Seguimiento de pedidos, asignaciones y registro del pago en efectivo.")
@SecurityRequirement(name="bearerAuth")
@RestController
@RequestMapping("/api/v1/pedidos")
public class PedidoController {
    private final VentaRepository ventas;
    private final ClienteRepository clientes;
    private final UsuarioRepository usuarios;
    private final ProductoRepository productos;
    private final JdbcTemplate jdbc;
    public PedidoController(VentaRepository ventas, ClienteRepository clientes, UsuarioRepository usuarios, ProductoRepository productos, JdbcTemplate jdbc){
        this.ventas=ventas; this.clientes=clientes; this.usuarios=usuarios; this.productos=productos; this.jdbc=jdbc;
    }
    private static String correo(Jwt jwt){
        if (jwt==null || jwt.getSubject()==null) throw new org.springframework.security.access.AccessDeniedException("Debes iniciar sesión.");
        return jwt.getSubject();
    }
    private static String rol(Jwt jwt){ return jwt.getClaimAsString("role"); }
    private static void exigir(Jwt jwt, String... roles) {
        String r=rol(jwt);
        if (r==null || !Set.of(roles).contains(r)) throw new org.springframework.security.access.AccessDeniedException("No tienes permiso para esta acción.");
    }
    @Operation(summary="Ver mis pedidos",description="Consulta únicamente los pedidos del correo autenticado.")
    @GetMapping("/mis")
    public List<Venta> misPedidos(@AuthenticationPrincipal Jwt jwt){
        String email=correo(jwt);
        Cliente cliente=clientes.findFirstByEmailIgnoreCase(email).orElse(null);
        if(cliente==null) return List.of();
        return ventas.findAll().stream().filter(v->cliente.getId().equals(v.getClienteId()))
                .sorted(Comparator.comparing(Venta::getId).reversed()).toList();
    }
    @Operation(summary="Panel de despachos",description="ADMIN y OPERADORA ven todos; REPARTIDOR solo sus pedidos asignados.")
    @GetMapping("/operacion")
    public List<Venta> operacion(@AuthenticationPrincipal Jwt jwt){
        String email=correo(jwt); exigir(jwt,"ADMIN","OPERADORA","REPARTIDOR");
        return ventas.findAll().stream().filter(v-> !"REPARTIDOR".equals(rol(jwt)) ||
                        email.equalsIgnoreCase(v.getRepartidorEmail()))
                .sorted(Comparator.comparing(Venta::getId).reversed()).toList();
    }
    public record Asignacion(String repartidorEmail) {}
    @Operation(summary="Asignar un repartidor",description="Solo ADMIN y OPERADORA pueden asignar repartidores.")
    @Transactional
    @PutMapping("/{id}/asignar")
    public Venta asignar(@AuthenticationPrincipal Jwt jwt,@PathVariable Long id,@RequestBody Asignacion datos){
        correo(jwt);exigir(jwt,"ADMIN","OPERADORA");
        if(datos==null || datos.repartidorEmail()==null) throw new IllegalArgumentException("Ingresa el correo del repartidor.");
        String email=datos.repartidorEmail().trim().toLowerCase();
        var usuario=usuarios.findByEmail(email).orElseThrow(()->new IllegalArgumentException("No existe ese repartidor."));
        if(!"REPARTIDOR".equals(usuario.getRol().getNombre())) throw new IllegalArgumentException("La cuenta no corresponde a un repartidor.");
        Venta pedido=ventas.findById(id).orElseThrow(()->new IllegalArgumentException("Pedido no encontrado."));
        if("ENTREGADO".equals(pedido.getEstado()) || "CANCELADO".equals(pedido.getEstado())) throw new IllegalArgumentException("Este pedido ya está cerrado.");
        pedido.setRepartidorEmail(email);
        pedido.setEstado("ASIGNADO");
        return ventas.save(pedido);
    }
    public record CambioEstado(String estado) {}
    @Operation(summary="Cambiar estado del pedido",description="El repartidor actualiza sus entregas. El pago en efectivo se registra automáticamente al marcar ENTREGADO.")
    @Transactional
    @PutMapping("/{id}/estado")
    public ResponseEntity<Venta> estado(@AuthenticationPrincipal Jwt jwt,@PathVariable Long id,@RequestBody CambioEstado cambio){
        String email=correo(jwt); exigir(jwt,"ADMIN","OPERADORA","REPARTIDOR");
        if(cambio==null || cambio.estado()==null || !Set.of("PENDIENTE","ASIGNADO","EN_REPARTO","ENTREGADO","CANCELADO").contains(cambio.estado()))
            throw new IllegalArgumentException("Estado no válido.");
        Venta pedido=ventas.findById(id).orElseThrow(()->new IllegalArgumentException("Pedido no encontrado."));
        if("REPARTIDOR".equals(rol(jwt))){
            if(!email.equalsIgnoreCase(pedido.getRepartidorEmail())) throw new org.springframework.security.access.AccessDeniedException("El pedido no está asignado a tu cuenta.");
            if(!Set.of("EN_REPARTO","ENTREGADO").contains(cambio.estado())) throw new org.springframework.security.access.AccessDeniedException("El repartidor solo puede iniciar reparto o confirmar una entrega.");
        }
        if("ENTREGADO".equals(pedido.getEstado()) || "CANCELADO".equals(pedido.getEstado())) throw new IllegalArgumentException("El pedido ya está cerrado.");
        if("ENTREGADO".equals(cambio.estado()) && (pedido.getRepartidorEmail()==null || pedido.getRepartidorEmail().isBlank()))
            throw new IllegalArgumentException("Primero debes asignar el pedido a un repartidor.");
        // Si se cancela, se devuelven las unidades al stock una sola vez.
        if("CANCELADO".equals(cambio.estado())){
            List<Map<String,Object>> detalles=jdbc.queryForList("SELECT producto_id,cantidad FROM detalles_venta WHERE venta_id=? ORDER BY producto_id",id);
            for(Map<String,Object> d:detalles){
                long productoId=((Number)d.get("producto_id")).longValue();
                int cantidad=((Number)d.get("cantidad")).intValue();
                var producto=productos.buscarParaCompra(productoId)
                    .orElseThrow(()->new IllegalArgumentException("No existe el cilindro del pedido."));
                producto.setStock(Math.addExact(producto.getStock(),cantidad));
                productos.save(producto);
            }
        }
        pedido.setEstado(cambio.estado());
        if("ENTREGADO".equals(cambio.estado())){
            pedido.setFechaEntrega(LocalDateTime.now());
            pedido.setPagoRegistrado(true); // Pago en efectivo registrado al confirmar recepción.
        }
        return ResponseEntity.ok(ventas.save(pedido));
    }
}
