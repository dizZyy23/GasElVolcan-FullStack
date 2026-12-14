package com.gaselvolcan.backend.controller;
import com.gaselvolcan.backend.entity.Usuario;
import com.gaselvolcan.backend.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;


import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.Map;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
@Tag(name = "Autenticación", description = "Permite crear una cuenta e iniciar sesión para obtener el token JWT.")
@RestController @RequestMapping("/api/v1/auth")
public class AuthController {
private final UsuarioRepository usuarios; private final RolRepository roles; private final PasswordEncoder encoder; private final JwtEncoder jwt;
@Value("${app.jwt.expiration-seconds}") private long expiry;
public AuthController(UsuarioRepository u,RolRepository r,PasswordEncoder e,JwtEncoder j){usuarios=u;roles=r;encoder=e;jwt=j;}
@Schema(description = "Datos necesarios para registrar un usuario")
public record Registro(@Schema(description = "Nombre completo", example = "Camila Pérez") String nombre,
                       @Schema(description = "Correo electrónico único", example = "camila@gaselvolcan.test") String email,
                       @Schema(description = "Contraseña de al menos 8 caracteres", example = "ClaveSegura2026!") String password) {}
@Schema(description = "Credenciales de acceso a Gas El Volcán")
public record Login(@Schema(description = "Correo electrónico del usuario", example = "admin@gaselvolcan.test") String email,
                    @Schema(description = "Contraseña del usuario", example = "SnackDemo2026!") String password) {}
@Operation(summary = "Crear una cuenta", description = "Registra un usuario con rol USER. La contraseña se guarda cifrada con BCrypt y este paso no requiere token.")
@ApiResponses({@ApiResponse(responseCode = "201", description = "Usuario registrado"), @ApiResponse(responseCode = "400", description = "Datos inválidos"), @ApiResponse(responseCode = "409", description = "Correo ya registrado")})
@PostMapping("/registro") public ResponseEntity<?> registro(@RequestBody Registro dto){
if(dto.nombre()==null||dto.nombre().isBlank()||dto.email()==null||!dto.email().contains("@")||dto.password()==null||dto.password().length()<8) return ResponseEntity.badRequest().body(Map.of("error","Nombre, email valido y password de minimo 8 caracteres requeridos"));
String email=dto.email().trim().toLowerCase(); if(usuarios.existsByEmail(email)) return ResponseEntity.status(409).body(Map.of("error","Email ya registrado"));
Usuario u=new Usuario();u.setNombre(dto.nombre());u.setEmail(email);u.setPassword(encoder.encode(dto.password()));u.setRol(roles.findByNombre("USER").orElseThrow());usuarios.save(u);
return ResponseEntity.status(201).body(Map.of("id",u.getId(),"email",u.getEmail(),"rol","USER"));}
@Operation(summary = "Ingresar al sistema", description = "Comprueba el correo y la contraseña. Si son correctos, entrega un token JWT para usar en Authorize.")
@ApiResponses({@ApiResponse(responseCode = "200", description = "Token JWT generado"), @ApiResponse(responseCode = "401", description = "Credenciales inválidas")})
@PostMapping("/login") public ResponseEntity<?> login(@RequestBody Login dto){
if(dto.email()==null||dto.password()==null) return ResponseEntity.status(401).body(Map.of("error","Credenciales invalidas"));
Usuario u=usuarios.findByEmail(dto.email().trim().toLowerCase()).orElse(null);
if(u==null||!encoder.matches(dto.password(),u.getPassword())) return ResponseEntity.status(401).body(Map.of("error","Credenciales invalidas"));
Instant now=Instant.now();JwtClaimsSet claims=JwtClaimsSet.builder().issuer("gas-el-volcan").subject(u.getEmail()).issuedAt(now).expiresAt(now.plusSeconds(expiry)).claim("role",u.getRol().getNombre()).build();
String token=jwt.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(),claims)).getTokenValue();
return ResponseEntity.ok(Map.of("token",token,"tipo","Bearer","expiraEnSegundos",expiry));}
}
