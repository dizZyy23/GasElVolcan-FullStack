package com.gaselvolcan.backend.controller;
import com.gaselvolcan.backend.entity.Producto;
import com.gaselvolcan.backend.service.ProductoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.hateoas.*;
import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.*;

@Tag(name = "Productos", description = "Aquí puedes consultar y mantener al día los productos de la tienda. Las consultas GET incluyen enlaces para navegar por la API.")
@SecurityRequirement(name = "bearerAuth")
@RestController
@RequestMapping("/api/v1/productos")
public class ProductoController {
    private final ProductoService service;
    public ProductoController(ProductoService service) { this.service = service; }

    @Operation(summary = "Ver productos", description = "Muestra los productos que están guardados en la tienda, con enlaces para consultar cada uno.")
    @ApiResponse(responseCode = "200", description = "Consulta realizada")
    @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")
    @GetMapping
    public CollectionModel<EntityModel<Producto>> obtenerTodos() {
List<EntityModel<Producto>> items=service.obtenerTodos().stream().map(this::modelo).toList();
return CollectionModel.of(items,linkTo(methodOn(ProductoController.class).obtenerTodos()).withSelfRel()); }
private EntityModel<Producto> modelo(Producto p){return EntityModel.of(p,
linkTo(methodOn(ProductoController.class).buscarPorId(p.getId())).withSelfRel(),
linkTo(methodOn(ProductoController.class).obtenerTodos()).withRel("productos"));}

    @Operation(summary = "Buscar un producto", description = "Busca un producto por su ID. Si existe, devuelve sus datos y los enlaces relacionados.")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Producto encontrado"), @ApiResponse(responseCode = "404", description = "Producto no encontrado"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @GetMapping("/{id}")
    public ResponseEntity<EntityModel<Producto>> buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id).map(this::modelo).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Agregar un producto", description = "Guarda un producto nuevo con la información enviada en la solicitud.")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Producto guardado"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @PostMapping
    public Producto crear(@RequestBody Producto producto) { return service.guardar(producto); }

    @Operation(summary = "Editar un producto", description = "Actualiza los datos de un producto que ya está registrado.")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Producto actualizado"), @ApiResponse(responseCode = "404", description = "Producto no encontrado"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @PutMapping("/{id}")
    public ResponseEntity<Producto> actualizar(@PathVariable Long id, @RequestBody Producto producto) {
        Producto actualizado = service.actualizar(id, producto);
        return (actualizado != null) ? ResponseEntity.ok(actualizado) : ResponseEntity.notFound().build();
    }

    @Operation(summary = "Eliminar un producto", description = "Quita un producto del catálogo usando su ID.")
    @ApiResponses({@ApiResponse(responseCode = "204", description = "Producto eliminado"), @ApiResponse(responseCode = "404", description = "Producto no encontrado"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        return service.eliminar(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}