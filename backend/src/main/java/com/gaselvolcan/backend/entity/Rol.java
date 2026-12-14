package com.gaselvolcan.backend.entity;
import jakarta.persistence.*;
@Entity @Table(name="roles")
public class Rol { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @Column(nullable=false,unique=true) private String nombre;
public Long getId(){return id;} public String getNombre(){return nombre;} public void setNombre(String n){nombre=n;}}
