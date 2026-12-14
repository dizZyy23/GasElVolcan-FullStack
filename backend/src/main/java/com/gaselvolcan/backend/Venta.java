package com.gaselvolcan.backend.entity;
import jakarta.persistence.*;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;

@Schema(description = "Información de una venta de la tienda")
@Entity
@Table(name = "ventas")
public class Venta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Número que identifica a la venta", example = "1")
    private Long id;
    @Schema(description = "ID del cliente que realizó la compra", example = "1")
    private Long clienteId; // Enlace manual para evitar relaciones JPA
    @Schema(description = "Total de la venta en pesos chilenos", example = "6990")
    private Integer total;
    @Schema(description = "Estado actual de la venta", example = "PENDIENTE")
    private String estado;
    @Schema(description = "Momento en que se registró la venta", example = "2026-11-16T10:30:00")
    private LocalDateTime fecha;

    @Column(name="direccion_entrega") private String direccionEntrega;
    @Column(name="telefono_contacto") private String telefonoContacto;
    @Column(name="repartidor_email") private String repartidorEmail;
    @Column(name="metodo_pago") private String metodoPago = "EFECTIVO";
    @Column(name="pago_registrado") private Boolean pagoRegistrado = false;
    @Column(name="fecha_entrega") private LocalDateTime fechaEntrega;

    @PrePersist
    public void prePersist() { this.fecha = LocalDateTime.now(); }

    public String getDireccionEntrega(){return direccionEntrega;}
    public void setDireccionEntrega(String s){direccionEntrega=s;}
    public String getTelefonoContacto(){return telefonoContacto;}
    public void setTelefonoContacto(String s){telefonoContacto=s;}
    public String getRepartidorEmail(){return repartidorEmail;}
    public void setRepartidorEmail(String s){repartidorEmail=s;}
    public String getMetodoPago(){return metodoPago;}
    public void setMetodoPago(String s){metodoPago=s;}
    public Boolean getPagoRegistrado(){return pagoRegistrado;}
    public void setPagoRegistrado(Boolean b){pagoRegistrado=b;}
    public LocalDateTime getFechaEntrega(){return fechaEntrega;}
    public void setFechaEntrega(LocalDateTime d){fechaEntrega=d;}
    public Venta() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getClienteId() { return clienteId; }
    public void setClienteId(Long clienteId) { this.clienteId = clienteId; }
    public Integer getTotal() { return total; }
    public void setTotal(Integer total) { this.total = total; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
    public LocalDateTime getFecha() { return fecha; }
    public void setFecha(LocalDateTime fecha) { this.fecha = fecha; }
}