package com.gaselvolcan.backend.controller;
import com.gaselvolcan.backend.entity.Cliente;
import com.gaselvolcan.backend.service.ClienteService;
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

@Tag(name = "Clientes", description = "Permite ver, agregar, editar y eliminar clientes. En los GET también se incluyen enlaces de navegación.")
@SecurityRequirement(name = "bearerAuth")
@RestController
@RequestMapping("/api/v1/clientes")
public class ClienteController {
    private final ClienteService service;
    public ClienteController(ClienteService service) { this.service = service; }

    @Operation(summary = "Ver clientes", description = "Devuelve los clientes guardados y los enlaces para consultar sus fichas.")
    @ApiResponse(responseCode = "200", description = "Consulta realizada")
    @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")
    @GetMapping
    public CollectionModel<EntityModel<Cliente>> obtenerTodos() {
        List<EntityModel<Cliente>> items = service.obtenerTodos().stream().map(this::modelo).toList();
        return CollectionModel.of(items, linkTo(methodOn(ClienteController.class).obtenerTodos()).withSelfRel());
    }

    private EntityModel<Cliente> modelo(Cliente item) {
        return EntityModel.of(item,
            linkTo(methodOn(ClienteController.class).buscarPorId(item.getId())).withSelfRel(),
            linkTo(methodOn(ClienteController.class).obtenerTodos()).withRel("clientes"));
    }

    @Operation(summary = "Buscar un cliente", description = "Muestra los datos del cliente indicado por su ID, si está registrado.")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Cliente encontrado"), @ApiResponse(responseCode = "404", description = "Cliente no encontrado"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @GetMapping("/{id}")
    public ResponseEntity<EntityModel<Cliente>> buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id).map(this::modelo).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Agregar un cliente", description = "Registra un nuevo cliente con el nombre y correo enviados.")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Cliente guardado"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @PostMapping
    public Cliente crear(@RequestBody Cliente cliente) { return service.guardar(cliente); }

    @Operation(summary = "Editar un cliente", description = "Permite cambiar los datos de un cliente existente.")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Cliente actualizado"), @ApiResponse(responseCode = "404", description = "Cliente no encontrado"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @PutMapping("/{id}")
    public ResponseEntity<Cliente> actualizar(@PathVariable Long id, @RequestBody Cliente cliente) {
        Cliente actualizado = service.actualizar(id, cliente);
        return (actualizado != null) ? ResponseEntity.ok(actualizado) : ResponseEntity.notFound().build();
    }

    @Operation(summary = "Eliminar un cliente", description = "Borra el cliente que corresponde al ID indicado.")
    @ApiResponses({@ApiResponse(responseCode = "204", description = "Cliente eliminado"), @ApiResponse(responseCode = "404", description = "Cliente no encontrado"), @ApiResponse(responseCode = "401", description = "Hace falta iniciar sesión con JWT")})
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        return service.eliminar(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}