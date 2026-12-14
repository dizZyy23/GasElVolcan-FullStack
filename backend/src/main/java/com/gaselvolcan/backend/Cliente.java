package com.gaselvolcan.backend.entity;
import jakarta.persistence.*;
import io.swagger.v3.oas.annotations.media.Schema;
import com.fasterxml.jackson.annotation.JsonProperty;

@Schema(description = "Datos básicos de un cliente de Gas El Volcán")
@Entity
@Table(name = "clientes")
public class Cliente {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Número que identifica al cliente", example = "1")
    private Long id;
    @Schema(description = "Nombre completo del cliente", example = "Camila Pérez")
    private String nombre;
    @Schema(description = "Correo de contacto del cliente", example = "camila@example.com")
    private String email;
    @Schema(description = "Contraseña opcional; solo se recibe al guardar y nunca se muestra en las respuestas", example = "ClaveSegura2026!")
    @JsonProperty(access=JsonProperty.Access.WRITE_ONLY) private String password;

    public Cliente() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}