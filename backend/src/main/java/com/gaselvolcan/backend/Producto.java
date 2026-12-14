package com.gaselvolcan.backend.entity;
import jakarta.persistence.*;
import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Información de un producto de la tienda")
@Entity
@Table(name = "productos")
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Número que identifica al producto", example = "1")
    private Long id;
    @Schema(description = "Nombre con el que aparece en el catálogo", example = "Cilindro de gas 11 kg")
    private String titulo;
    @Schema(description = "Detalles del producto", example = "Cilindro de gas licuado de 11 kg")
    @Column(columnDefinition="TEXT") private String descripcion;
    @Schema(description = "Precio en pesos chilenos", example = "1990")
    private Integer precio;
    @Schema(description = "Cantidad que queda en stock", example = "45")
    private Integer stock;
    @Schema(description = "Enlace de la imagen, si tiene", example = "https://example.com/producto.jpg")
    private String imagen;

    public Producto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public Integer getPrecio() { return precio; }
    public void setPrecio(Integer precio) { this.precio = precio; }
    public Integer getStock() { return stock; }
    public void setStock(Integer stock) { this.stock = stock; }
    public String getImagen() { return imagen; }
    public void setImagen(String imagen) { this.imagen = imagen; }
}