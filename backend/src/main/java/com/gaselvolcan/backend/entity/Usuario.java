package com.gaselvolcan.backend.entity;
import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDateTime;
@Entity @Table(name="usuarios")
public class Usuario {
@Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
@Column(nullable=false,length=100) private String nombre;
@Column(nullable=false,unique=true,length=150) private String email;
@JsonIgnore @Column(nullable=false,length=255) private String password;
@ManyToOne(optional=false) @JoinColumn(name="rol_id") private Rol rol;
@Column(name="fecha_registro",insertable=false,updatable=false) private LocalDateTime fechaRegistro;
public Long getId(){return id;} public String getNombre(){return nombre;} public void setNombre(String v){nombre=v;}
public String getEmail(){return email;} public void setEmail(String v){email=v;}
public String getPassword(){return password;} public void setPassword(String v){password=v;}
public Rol getRol(){return rol;} public void setRol(Rol v){rol=v;}
public LocalDateTime getFechaRegistro(){return fechaRegistro;}
}
