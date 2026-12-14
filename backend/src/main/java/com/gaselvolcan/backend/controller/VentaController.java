package com.gaselvolcan.backend.controller;
import com.gaselvolcan.backend.entity.Venta;
import com.gaselvolcan.backend.service.VentaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.hateoas.CollectionModel;
import org.springframework.hateoas.EntityModel;
import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.*;

@Tag(name = "Ventas", description = "Aquí se consultan y administran las ventas registradas en Gas El Volcán.")
@SecurityRequirement(name = "bearerAuth")
@RestController
@RequestMapping("/api/v1/ventas")
public class VentaController {
    private final VentaService service;
    public VentaController(VentaService service) { this.service = service; }

    @Operation(summary = "Ver ventas", description = "Muestra las ventas registradas y enlaces para revisar cada una.")
    @ApiResponse(responseCode = "200", description = "Consulta realizada")
    @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")
    @GetMapping
    public CollectionModel<EntityModel<Venta>> obtenerTodos() {
        List<EntityModel<Venta>> items = service.obtenerTodos().stream().map(this::modelo).toList();
        return CollectionModel.of(items, linkTo(methodOn(VentaController.class).obtenerTodos()).withSelfRel());
    }

    private EntityModel<Venta> modelo(Venta item) {
        return EntityModel.of(item,
            linkTo(methodOn(VentaController.class).buscarPorId(item.getId())).withSelfRel(),
            linkTo(methodOn(VentaController.class).obtenerTodos()).withRel("ventas"));
    }

    @Operation(summary = "Buscar una venta", description = "Devuelve la información de una venta concreta usando su ID.")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Venta encontrada"), @ApiResponse(responseCode = "404", description = "Venta no encontrada"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @GetMapping("/{id}")
    public ResponseEntity<EntityModel<Venta>> buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id).map(this::modelo).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Registrar una venta", description = "Guarda una venta nueva con su cliente, monto y estado.")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Venta guardada"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @PostMapping
    public Venta crear(@RequestBody Venta venta) { return service.guardar(venta); }

    @Operation(summary = "Editar una venta", description = "Modifica los datos de una venta que ya existe.")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Venta actualizada"), @ApiResponse(responseCode = "404", description = "Venta no encontrada"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @PutMapping("/{id}")
    public ResponseEntity<Venta> actualizar(@PathVariable Long id, @RequestBody Venta venta) {
        Venta actualizada = service.actualizar(id, venta);
        return (actualizada != null) ? ResponseEntity.ok(actualizada) : ResponseEntity.notFound().build();
    }

    @Operation(summary = "Eliminar una venta", description = "Elimina la venta que corresponde al ID indicado.")
    @ApiResponses({@ApiResponse(responseCode = "204", description = "Venta eliminada"), @ApiResponse(responseCode = "404", description = "Venta no encontrada"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        return service.eliminar(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}